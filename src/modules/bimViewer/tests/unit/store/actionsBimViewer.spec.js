import actions from "../../../store/actionsBimViewer";
import sinon from "sinon";
import {expect} from "chai";

describe("src/modules/bimViewer/store/actionsBimViewer.js", () => {
    let dispatch;

    beforeEach(() => {
        dispatch = sinon.stub().resolves();
    });

    afterEach(() => {
        sinon.restore();
    });

    it("action: loadModel() exception: missing loader", async function () {
        const payload = {
            type: "abc",
            url: "http://localhost/model.ifc",
            visible: true
        };

        try {
            await actions.loadModel({
                dispatch,
                getters: {
                    xeokitIfcLoader: null
                },
                rootGetters: {
                    "Modules/BimViewer/xeokitViewer": {
                        scene: {}
                    }
                }
            }, payload);
        }
        catch (e) {
            expect(e.message).to.equal("No loader found for type: abc");
            return;
        }
        // catch block must succeed the test, here final report to fail.
        expect(false, "Test failed!").to.be.true;
    });

    it("action: loadModel() from url", async function () {
        const payload = {
                type: "ifc",
                url: "http://localhost/model.ifc",
                visible: true
            },
            mockLoadedModel = {
                on: sinon.stub().callsFake((event, callback) => {
                    if (event === "loaded") {
                        return callback();
                    }
                    return undefined;
                })
            },
            mockIfcLoader = {
                load: sinon.stub().returns(mockLoadedModel)
            },
            mockGetters = {
                xeokitIfcLoader: mockIfcLoader,
                loadedModels: []
            },
            rootGetters = {
                "Modules/BimViewer/xeokitViewer": {
                    scene: {
                        setObjectsSelected: sinon.stub()
                    }
                }
            };

        dispatch = sinon.stub().callsFake((action, payload2) => {
            if (action === "handleModelLoaderEvents") {
                payload2.loadedModel.on("loaded", () => {
                    payload2.resolve(payload2.loadedModel);
                });
                return Promise.resolve();
            }
            return Promise.resolve();
        });

        // eslint-disable-next-line one-var
        const result = await actions.loadModel({
            dispatch,
            getters: mockGetters,
            rootGetters
        }, payload);

        expect(dispatch.calledWith("loadFromBlob")).to.be.false;
        expect(dispatch.calledWith("handleModelLoaderEvents")).to.be.true;
        expect(result).to.equal(mockLoadedModel);
    });

    it("action: loadModel() from blob", async function () {
        const payload = {
                type: "ifc",
                url: "blob:http://localhost/model.ifc",
                visible: true
            },
            mockBlob = new Blob(["mock data"], {type: "application/octet-stream"}),
            mockLoadedModel = {
                on: sinon.stub().callsFake((event, callback) => {
                    if (event === "loaded") {
                        return callback();
                    }
                    return undefined;
                })
            },
            mockIfcLoader = {
                load: sinon.stub().returns(mockLoadedModel)
            },
            mockGetters = {
                xeokitIfcLoader: mockIfcLoader
            },
            rootGetters = {
                "Modules/BimViewer/xeokitViewer": {
                    scene: {
                        setObjectsSelected: () => sinon.stub()
                    }
                }
            },
            globalFetch = global.fetch,
            localDispatch = sinon.stub().callsFake((action, payload2) => {
                if (action === "handleModelLoaderEvents") {
                    payload2.loadedModel.on("loaded", () => {
                        payload2.resolve(payload2.loadedModel);
                    });
                    return Promise.resolve();
                }
                if (action === "loadFromBlob") {
                    return Promise.resolve(mockLoadedModel);
                }
                return Promise.resolve();
            });

        global.fetch = sinon.stub().resolves({
            blob: sinon.stub().resolves(mockBlob)
        });

        // eslint-disable-next-line one-var
        const result = await actions.loadModel({dispatch: localDispatch, getters: mockGetters, rootGetters}, payload);

        expect(localDispatch.calledWith("loadFromBlob")).to.be.true;
        expect(localDispatch.calledWith("handleModelLoaderEvents")).to.be.false;
        expect(result).to.equal(mockLoadedModel);

        delete global.fetch;
        global.fetch = globalFetch;
    });

    describe("addPluginFastNav", () => {
        let commit, getters, mockFastNavPlugin, mockXeoKitSdk, mockViewer, mockPluginInstance;

        beforeEach(() => {
            commit = sinon.stub();
            mockViewer = {
                scene: {}
            };
            getters = {
                xeokitViewer: mockViewer
            };

            mockPluginInstance = {id: "fastNavPlugin"};
            mockFastNavPlugin = sinon.stub().returns(mockPluginInstance);
            mockXeoKitSdk = {
                FastNavPlugin: mockFastNavPlugin
            };

            global.window = global.window || {};
            global.window.XeoKitSdk = mockXeoKitSdk;
            global.window.__xeokitSdkLoaded = true;

            dispatch = sinon.stub().callsFake((actionName) => {
                if (actionName === "loadXeokitSdk") {
                    return Promise.resolve(mockXeoKitSdk);
                }
                return Promise.resolve();
            });
        });

        afterEach(() => {
            sinon.restore();
            if (global.window) {
                delete global.window.XeoKitSdk;
                delete global.window.__xeokitSdkLoaded;
            }
        });

        it("should instantiate FastNavPlugin with all payload config options", async () => {
            try {
                await actions.initializeBimViewer({dispatch});
            }
            catch (error) {
                console.error(error);
            }

            const payload = {
                    hideEdges: true,
                    hideSAO: true,
                    hideColorTexture: true,
                    hidePBR: true,
                    hideTransparentObjects: false,
                    scaleCanvasResolution: false,
                    defaultScaleCanvasResolutionFactor: 1.0,
                    scaleCanvasResolutionFactor: 0.6,
                    delayBeforeRestore: true,
                    delayBeforeRestoreSeconds: 0.5
                },
                configPassed = mockFastNavPlugin.firstCall.args[1];

            actions.addPluginFastNav({commit, getters}, payload);

            expect(mockFastNavPlugin.calledOnce).to.be.true;
            expect(mockFastNavPlugin.firstCall.args[0]).to.equal(mockViewer);

            expect(configPassed).to.deep.include({
                hideEdges: true,
                hideSAO: true,
                hideColorTexture: true,
                hidePBR: true,
                hideTransparentObjects: false,
                scaleCanvasResolution: false,
                defaultScaleCanvasResolutionFactor: 1.0,
                scaleCanvasResolutionFactor: 0.6,
                delayBeforeRestore: true,
                delayBeforeRestoreSeconds: 0.5
            });

            expect(commit.calledOnce).to.be.true;
            expect(commit.firstCall.args[0]).to.equal("setXeokitPluginFastNav");
            expect(commit.firstCall.args[1]).to.equal(mockPluginInstance);
        });

        it("should instantiate FastNavPlugin with partial payload config", async () => {
            try {
                await actions.initializeBimViewer({dispatch});
            }
            catch (error) {
                console.error(error);
            }

            const payload = {
                    hideEdges: false,
                    hideSAO: false,
                    delayBeforeRestore: false
                },
                configPassed = mockFastNavPlugin.firstCall.args[1];

            actions.addPluginFastNav({commit, getters}, payload);

            expect(mockFastNavPlugin.calledOnce).to.be.true;

            expect(configPassed.hideEdges).to.equal(false);
            expect(configPassed.hideSAO).to.equal(false);
            expect(configPassed.delayBeforeRestore).to.equal(false);

            expect(configPassed).to.have.property("hideColorTexture");
            expect(configPassed).to.have.property("hidePBR");
            expect(configPassed).to.have.property("hideTransparentObjects");
            expect(configPassed).to.have.property("scaleCanvasResolution");
            expect(configPassed).to.have.property("defaultScaleCanvasResolutionFactor");
            expect(configPassed).to.have.property("scaleCanvasResolutionFactor");
            expect(configPassed).to.have.property("delayBeforeRestoreSeconds");

            expect(commit.calledOnce).to.be.true;
            expect(commit.firstCall.args[0]).to.equal("setXeokitPluginFastNav");
        });

        it("should pass all config properties from payload to FastNavPlugin", async () => {
            try {
                await actions.initializeBimViewer({dispatch});
            }
            catch (error) {
                console.error(error);
            }

            const payload = {
                    hideEdges: true,
                    hideSAO: false,
                    hideColorTexture: true,
                    hidePBR: false,
                    hideTransparentObjects: true,
                    scaleCanvasResolution: true,
                    defaultScaleCanvasResolutionFactor: 0.8,
                    scaleCanvasResolutionFactor: 0.4,
                    delayBeforeRestore: false,
                    delayBeforeRestoreSeconds: 1.0
                },
                configPassed = mockFastNavPlugin.firstCall.args[1];

            actions.addPluginFastNav({commit, getters}, payload);

            expect(configPassed).to.have.all.keys([
                "hideEdges",
                "hideSAO",
                "hideColorTexture",
                "hidePBR",
                "hideTransparentObjects",
                "scaleCanvasResolution",
                "defaultScaleCanvasResolutionFactor",
                "scaleCanvasResolutionFactor",
                "delayBeforeRestore",
                "delayBeforeRestoreSeconds"
            ]);

            expect(configPassed.hideEdges).to.equal(payload.hideEdges);
            expect(configPassed.hideSAO).to.equal(payload.hideSAO);
            expect(configPassed.hideColorTexture).to.equal(payload.hideColorTexture);
            expect(configPassed.hidePBR).to.equal(payload.hidePBR);
            expect(configPassed.hideTransparentObjects).to.equal(payload.hideTransparentObjects);
            expect(configPassed.scaleCanvasResolution).to.equal(payload.scaleCanvasResolution);
            expect(configPassed.defaultScaleCanvasResolutionFactor).to.equal(payload.defaultScaleCanvasResolutionFactor);
            expect(configPassed.scaleCanvasResolutionFactor).to.equal(payload.scaleCanvasResolutionFactor);
            expect(configPassed.delayBeforeRestore).to.equal(payload.delayBeforeRestore);
            expect(configPassed.delayBeforeRestoreSeconds).to.equal(payload.delayBeforeRestoreSeconds);
        });
    });

});
