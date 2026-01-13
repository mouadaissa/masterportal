import actions from "../../../store/ToolSao/actions";
import sinon from "sinon";
import {expect} from "chai";

describe("src/modules/bimViewer/store/ToolSao/actions.js", () => {
    let commit, rootGetters, xeokitViewer, selectedSceneConfig, localStorageStub;

    beforeEach(() => {
        commit = sinon.stub();
        localStorageStub = {
            getItem: sinon.stub(),
            setItem: sinon.stub()
        };

        // Mock localStorage
        global.localStorage = localStorageStub;

        selectedSceneConfig = {
            id: "test-scene-1"
        };

        xeokitViewer = {
            scene: {
                sao: {
                    supported: true,
                    enabled: false,
                    intensity: 0,
                    bias: 0,
                    scale: 0,
                    minResolution: 0,
                    numSamples: 0,
                    kernelRadius: 0,
                    blendCutoff: 0,
                    blendFactor: 0,
                    blur: false
                }
            }
        };

        rootGetters = {
            "Modules/BimViewer/xeokitViewer": xeokitViewer,
            "Modules/BimViewer/sceneConfigSelected": selectedSceneConfig
        };
    });

    afterEach(() => {
        sinon.restore();
        localStorageStub.getItem.reset();
        localStorageStub.setItem.reset();
    });

    describe("setSaoSettings", () => {
        it("should load settings from config payload when no localStorage value exists", () => {
            localStorageStub.getItem.returns(null);

            const payload = {
                enabled: true,
                intensity: 0.2,
                bias: 0.6,
                scale: 1.5,
                minResolution: 0.1,
                numSamples: 12,
                kernelRadius: 120,
                blendCutoff: 0.5,
                blendFactor: 0.8,
                blur: true
            };

            actions.setSaoSettings({commit, rootGetters}, payload);

            expect(localStorageStub.getItem.calledWith("bimViewerToolSaoSettings-test-scene-1")).to.be.true;
            expect(localStorageStub.setItem.calledWith(
                "bimViewerToolSaoSettings-test-scene-1",
                JSON.stringify(payload)
            )).to.be.true;

            expect(xeokitViewer.scene.sao.enabled).to.equal(true);
            expect(xeokitViewer.scene.sao.intensity).to.equal(0.2);
            expect(xeokitViewer.scene.sao.bias).to.equal(0.6);
            expect(xeokitViewer.scene.sao.scale).to.equal(1.5);
            expect(xeokitViewer.scene.sao.minResolution).to.equal(0.1);
            expect(xeokitViewer.scene.sao.numSamples).to.equal(12);
            expect(xeokitViewer.scene.sao.kernelRadius).to.equal(120);
            expect(xeokitViewer.scene.sao.blendCutoff).to.equal(0.5);
            expect(xeokitViewer.scene.sao.blendFactor).to.equal(0.8);
            expect(xeokitViewer.scene.sao.blur).to.equal(true);

            expect(commit.calledWith("setSaoStatus", true)).to.be.true;
            expect(commit.calledWith("setSaoSettings", payload)).to.be.true;
        });

        it("should use payload when provided, even if localStorage exists", () => {
            const storedSettings = {
                    enabled: false,
                    intensity: 0.3,
                    bias: 0.7,
                    blur: false
                },
                payload = {
                    enabled: true,
                    intensity: 0.2
                };

            localStorageStub.getItem.returns(JSON.stringify(storedSettings));


            actions.setSaoSettings({commit, rootGetters}, payload);

            expect(localStorageStub.getItem.calledWith("bimViewerToolSaoSettings-test-scene-1")).to.be.true;
            expect(xeokitViewer.scene.sao.enabled).to.equal(true);
            expect(xeokitViewer.scene.sao.intensity).to.equal(0.2);

            expect(commit.calledWith("setSaoStatus", true)).to.be.true;
            expect(commit.calledWith("setSaoSettings", payload)).to.be.true;
            expect(localStorageStub.setItem.calledWith(
                "bimViewerToolSaoSettings-test-scene-1",
                JSON.stringify(payload)
            )).to.be.true;
        });

        it("should load settings from localStorage when no payload is provided", () => {
            const storedSettings = {
                enabled: false,
                intensity: 0.3,
                bias: 0.7,
                blur: false
            };

            localStorageStub.getItem.returns(JSON.stringify(storedSettings));

            actions.setSaoSettings({commit, rootGetters}, undefined);

            expect(localStorageStub.getItem.calledWith("bimViewerToolSaoSettings-test-scene-1")).to.be.true;
            expect(xeokitViewer.scene.sao.enabled).to.equal(false);
            expect(xeokitViewer.scene.sao.intensity).to.equal(0.3);
            expect(xeokitViewer.scene.sao.bias).to.equal(0.7);
            expect(xeokitViewer.scene.sao.blur).to.equal(false);

            expect(commit.calledWith("setSaoStatus", false)).to.be.true;
            expect(commit.calledWith("setSaoSettings", storedSettings)).to.be.true;
        });

        it("should store settings per scene using scene ID in localStorage key", () => {
            localStorageStub.getItem.returns(null);

            const scene1 = {id: "scene-1"},
                scene2 = {id: "scene-2"};

            rootGetters["Modules/BimViewer/sceneConfigSelected"] = scene1;
            // eslint-disable-next-line one-var
            const payload1 = {enabled: true, intensity: 0.1};

            actions.setSaoSettings({commit, rootGetters}, payload1);

            expect(localStorageStub.setItem.calledWith(
                "bimViewerToolSaoSettings-scene-1",
                JSON.stringify(payload1)
            )).to.be.true;

            rootGetters["Modules/BimViewer/sceneConfigSelected"] = scene2;
            // eslint-disable-next-line one-var
            const payload2 = {enabled: false, intensity: 0.2};

            actions.setSaoSettings({commit, rootGetters}, payload2);

            expect(localStorageStub.setItem.calledWith(
                "bimViewerToolSaoSettings-scene-2",
                JSON.stringify(payload2)
            )).to.be.true;
        });

        it("should set saoStatus to null when SAO is not supported", () => {
            localStorageStub.getItem.returns(null);
            xeokitViewer.scene.sao.supported = false;

            const payload = {
                enabled: true,
                intensity: 0.2
            };

            actions.setSaoSettings({commit, rootGetters}, payload);

            expect(commit.calledWith("setSaoStatus", null)).to.be.true;
            expect(xeokitViewer.scene.sao.enabled).to.equal(false); // Should not be set
        });

        it("should set saoStatus to false when payload is null or undefined and SAO is supported", () => {
            localStorageStub.getItem.returns(null);

            actions.setSaoSettings({commit, rootGetters}, null);

            expect(commit.calledWith("setSaoStatus", false)).to.be.true;
            expect(commit.calledWith("setSaoSettings", null)).to.be.true;
        });

        it("should set saoStatus to false when enabled is explicitly false", () => {
            localStorageStub.getItem.returns(null);

            const payload = {
                enabled: false,
                intensity: 0.2
            };

            actions.setSaoSettings({commit, rootGetters}, payload);

            expect(commit.calledWith("setSaoStatus", false)).to.be.true;
            expect(xeokitViewer.scene.sao.enabled).to.equal(false);
        });

        it("should set saoStatus to true when enabled is true", () => {
            localStorageStub.getItem.returns(null);

            const payload = {
                enabled: true
            };

            actions.setSaoSettings({commit, rootGetters}, payload);

            expect(commit.calledWith("setSaoStatus", true)).to.be.true;
            expect(xeokitViewer.scene.sao.enabled).to.equal(true);
        });

        it("should only apply settings that are defined in payload", () => {
            localStorageStub.getItem.returns(null);

            const payload = {
                intensity: 0.25,
                blur: true
            };

            // Set initial values
            xeokitViewer.scene.sao.intensity = 0.1;
            xeokitViewer.scene.sao.bias = 0.5;
            xeokitViewer.scene.sao.blur = false;

            actions.setSaoSettings({commit, rootGetters}, payload);

            expect(xeokitViewer.scene.sao.intensity).to.equal(0.25);
            expect(xeokitViewer.scene.sao.blur).to.equal(true);
            expect(xeokitViewer.scene.sao.bias).to.equal(0.5); // Should remain unchanged
        });

        it("should handle partial settings updates from localStorage", () => {
            const storedSettings = {
                intensity: 0.4,
                blendCutoff: 0.6
            };

            localStorageStub.getItem.returns(JSON.stringify(storedSettings));

            actions.setSaoSettings({commit, rootGetters}, {});

            expect(xeokitViewer.scene.sao.intensity).to.equal(0.4);
            expect(xeokitViewer.scene.sao.blendCutoff).to.equal(0.6);
            expect(commit.calledWith("setSaoSettings", storedSettings)).to.be.true;
        });

        it("should handle all SAO settings properties", () => {
            localStorageStub.getItem.returns(null);

            const payload = {
                enabled: true,
                intensity: 0.15,
                bias: 0.5,
                scale: 1.0,
                minResolution: 0.0,
                numSamples: 10,
                kernelRadius: 100,
                blendCutoff: 0.4,
                blendFactor: 1,
                blur: true
            };

            actions.setSaoSettings({commit, rootGetters}, payload);

            expect(xeokitViewer.scene.sao.enabled).to.equal(true);
            expect(xeokitViewer.scene.sao.intensity).to.equal(0.15);
            expect(xeokitViewer.scene.sao.bias).to.equal(0.5);
            expect(xeokitViewer.scene.sao.scale).to.equal(1.0);
            expect(xeokitViewer.scene.sao.minResolution).to.equal(0.0);
            expect(xeokitViewer.scene.sao.numSamples).to.equal(10);
            expect(xeokitViewer.scene.sao.kernelRadius).to.equal(100);
            expect(xeokitViewer.scene.sao.blendCutoff).to.equal(0.4);
            expect(xeokitViewer.scene.sao.blendFactor).to.equal(1);
            expect(xeokitViewer.scene.sao.blur).to.equal(true);
        });

        it("should handle invalid JSON in localStorage by throwing error", () => {
            localStorageStub.getItem.returns("invalid-json");

            // JSON.parse will throw an error for invalid JSON when trying to load from localStorage
            // Pass undefined to trigger localStorage loading
            expect(() => {
                actions.setSaoSettings({commit, rootGetters}, undefined);
            }).to.throw();
        });

        it("should save updated payload to localStorage when payload is provided", () => {
            const storedSettings = {
                    enabled: true,
                    intensity: 0.3
                },
                payload = {
                    enabled: false,
                    intensity: 0.4
                };

            localStorageStub.getItem.returns(JSON.stringify(storedSettings));


            actions.setSaoSettings({commit, rootGetters}, payload);

            // Should save the payload (user update), not the stored settings
            expect(localStorageStub.setItem.calledWith(
                "bimViewerToolSaoSettings-test-scene-1",
                JSON.stringify(payload)
            )).to.be.true;
            expect(xeokitViewer.scene.sao.enabled).to.equal(false);
            expect(xeokitViewer.scene.sao.intensity).to.equal(0.4);
        });
    });
});
