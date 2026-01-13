import {config, shallowMount} from "@vue/test-utils";
import {expect} from "chai";
import ToolSao from "../../../../components/tools/ToolSao.vue";
import IconButton from "../../../../../../shared/modules/buttons/components/IconButton.vue";
import {createStore} from "vuex";
import sinon from "sinon";

config.global.mocks.$t = key => key;

describe("src/modules/bimViewer/tests/unit/components/tools/ToolSao.vue", () => {
    let store, wrapper, setSaoSettingsStub;

    beforeEach(() => {
        setSaoSettingsStub = sinon.stub().resolves();

        store = createStore({
            modules: {
                Modules: {
                    namespaced: true,
                    modules: {
                        BimViewer: {
                            namespaced: true,
                            modules: {
                                ToolSao: {
                                    namespaced: true,
                                    state: () => ({
                                        saoStatus: null,
                                        saoSettings: {
                                            enabled: false,
                                            intensity: 0.15,
                                            bias: 0.5,
                                            scale: 1.0,
                                            minResolution: 0.0,
                                            numSamples: 10,
                                            kernelRadius: 100,
                                            blendCutoff: 0.4,
                                            blendFactor: 1,
                                            blur: true
                                        }
                                    }),
                                    getters: {
                                        saoStatus: state => state.saoStatus,
                                        saoSettings: state => state.saoSettings
                                    },
                                    actions: {
                                        setSaoSettings: setSaoSettingsStub
                                    },
                                    mutations: {
                                        setSaoStatus: (state, payload) => {
                                            state.saoStatus = payload;
                                        },
                                        setSaoSettings: (state, payload) => {
                                            if (payload) {
                                                state.saoSettings = {...state.saoSettings, ...payload};
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });

        wrapper = shallowMount(ToolSao, {
            global: {
                plugins: [store],
                stubs: {
                    IconButton: IconButton
                }
            }
        });
    });

    afterEach(() => {
        sinon.restore();
        wrapper.unmount();
    });

    it("renders the component", () => {
        expect(wrapper.exists()).to.be.true;
        expect(wrapper.find("div.ToolSao").exists()).to.be.true;
        expect(wrapper.find("button").exists()).to.be.true;
        expect(wrapper.find("i").exists()).to.be.true;
    });

    it("shows the correct aria-label when SAO is enabled", async () => {
        store.commit("Modules/BimViewer/ToolSao/setSaoStatus", true);
        await wrapper.vm.$nextTick();

        expect(wrapper.find("button").attributes("aria-label")).to.equal(
            "modules.bimViewer.tools.saoAriaLabelOn"
        );
    });

    it("shows the correct aria-label when SAO is disabled", async () => {
        store.commit("Modules/BimViewer/ToolSao/setSaoStatus", false);
        await wrapper.vm.$nextTick();

        expect(wrapper.find("button").attributes("aria-label")).to.equal(
            "modules.bimViewer.tools.saoAriaLabelOff"
        );
    });

    it("applies the correct button class when SAO is enabled", async () => {
        const button = wrapper.find("button");

        store.commit("Modules/BimViewer/ToolSao/setSaoStatus", true);
        await wrapper.vm.$nextTick();

        expect(button.classes()).to.include("bim-btn-highlight");
    });

    it("applies the correct button class when SAO is disabled", async () => {
        const button = wrapper.find("button");

        store.commit("Modules/BimViewer/ToolSao/setSaoStatus", false);
        await wrapper.vm.$nextTick();

        expect(button.classes()).to.not.include("bim-btn-highlight");
    });

    it("disables the button when SAO is not supported", async () => {
        store.commit("Modules/BimViewer/ToolSao/setSaoStatus", null);
        await wrapper.vm.$nextTick();

        const icon = wrapper.find("i");

        expect(icon.classes()).to.include("bi-lightbulb-off");
    });

    it("renders the correct icon when SAO is enabled", async () => {
        const icon = wrapper.find("i");

        store.commit("Modules/BimViewer/ToolSao/setSaoStatus", true);
        await wrapper.vm.$nextTick();

        expect(icon.classes()).to.include("bi-lightbulb");
    });

    it("renders the correct icon when SAO is disabled", async () => {
        const icon = wrapper.find("i");

        store.getters["Modules/BimViewer/ToolSao/saoStatus"] = false;
        await wrapper.vm.$nextTick();

        expect(icon.classes()).to.include("bi-lightbulb-off");
    });

    it("renders the correct icon when SAO is not supported", async () => {
        const icon = wrapper.find("i");

        store.getters["Modules/BimViewer/ToolSao/saoStatus"] = null;
        await wrapper.vm.$nextTick();

        expect(icon.classes()).to.include("bi-lightbulb-off");
    });

    describe("Settings Panel", () => {
        it("should toggle panel visibility when button is clicked", async () => {
            expect(wrapper.vm.panelVisible).to.be.false;
            expect(wrapper.find(".dropdown-menu").exists()).to.be.false;

            await wrapper.vm.togglePanel();
            await wrapper.vm.$nextTick();

            expect(wrapper.vm.panelVisible).to.be.true;
            expect(wrapper.find(".dropdown-menu").exists()).to.be.true;

            await wrapper.vm.togglePanel();
            await wrapper.vm.$nextTick();

            expect(wrapper.vm.panelVisible).to.be.false;
        });

        it("should hide panel when close button is clicked", async () => {
            wrapper.vm.panelVisible = true;
            await wrapper.vm.$nextTick();

            const closeBtn = wrapper.find(".close-btn");

            expect(closeBtn.exists()).to.be.true;

            await closeBtn.trigger("click");
            await wrapper.vm.$nextTick();

            expect(wrapper.vm.panelVisible).to.be.false;
        });

        it("should dispatch setSaoSettings when enabled checkbox is changed", async () => {
            wrapper.vm.panelVisible = true;
            await wrapper.vm.$nextTick();

            const enabledCheckbox = wrapper.find("#saoEnabled");

            expect(enabledCheckbox.exists()).to.be.true;

            await enabledCheckbox.setValue(false);
            await enabledCheckbox.trigger("change");
            await wrapper.vm.$nextTick();

            expect(setSaoSettingsStub.called).to.be.true;

            // eslint-disable-next-line one-var
            const callArgs = setSaoSettingsStub.getCall(0).args[1];

            expect(callArgs.enabled).to.be.false;
        });

        it("should dispatch setSaoSettings when blur checkbox is changed", async () => {
            wrapper.vm.panelVisible = true;
            await wrapper.vm.$nextTick();

            const blurCheckbox = wrapper.find("#saoBlur");

            expect(blurCheckbox.exists()).to.be.true;

            await blurCheckbox.setValue(false);
            await blurCheckbox.trigger("change");
            await wrapper.vm.$nextTick();

            expect(setSaoSettingsStub.called).to.be.true;

            // eslint-disable-next-line one-var
            const callArgs = setSaoSettingsStub.getCall(0).args[1];

            expect(callArgs.blur).to.be.false;
        });

        it("should dispatch setSaoSettings when intensity slider is changed", async () => {
            wrapper.vm.panelVisible = true;
            await wrapper.vm.$nextTick();

            const intensitySlider = wrapper.find("#saoIntensity");

            expect(intensitySlider.exists()).to.be.true;

            await intensitySlider.setValue(0.5);
            await intensitySlider.trigger("change");
            await wrapper.vm.$nextTick();

            expect(setSaoSettingsStub.called).to.be.true;

            // eslint-disable-next-line one-var
            const callArgs = setSaoSettingsStub.getCall(0).args[1];

            expect(callArgs.intensity).to.equal(0.5);
        });


        it("should display current settings values in the panel", async () => {
            wrapper.vm.panelVisible = true;
            await wrapper.vm.$nextTick();

            // Check that sliders exist and panel is rendered
            const intensitySlider = wrapper.find("#saoIntensity");

            expect(intensitySlider.exists()).to.be.true;

            // eslint-disable-next-line one-var
            const sliderValues = wrapper.findAll(".slider-value");

            expect(sliderValues.length).to.be.greaterThan(0);

            // Verify that settings are bound to the component
            expect(wrapper.vm.saoSettings).to.exist;
            expect(wrapper.vm.saoSettings.intensity).to.equal(0.15);
        });

        it("should not render settings panel when saoSettings is null", async () => {
            const testStore = createStore({
                    modules: {
                        Modules: {
                            namespaced: true,
                            modules: {
                                BimViewer: {
                                    namespaced: true,
                                    modules: {
                                        ToolSao: {
                                            namespaced: true,
                                            state: () => ({
                                                saoStatus: true,
                                                saoSettings: null
                                            }),
                                            getters: {
                                                saoStatus: state => state.saoStatus,
                                                saoSettings: state => state.saoSettings
                                            },
                                            actions: {
                                                setSaoSettings: setSaoSettingsStub
                                            },
                                            mutations: {
                                                setSaoStatus: (state, payload) => {
                                                    state.saoStatus = payload;
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }),

                testWrapper = shallowMount(ToolSao, {
                    global: {
                        plugins: [testStore],
                        stubs: {
                            IconButton: IconButton
                        }
                    }
                });

            testWrapper.vm.panelVisible = true;
            await testWrapper.vm.$nextTick();

            // eslint-disable-next-line one-var
            const content = testWrapper.find(".dropdown-content");

            expect(content.exists()).to.be.false;

            testWrapper.unmount();
        });

        it("should convert slider values to numbers when dispatching", async () => {
            wrapper.vm.panelVisible = true;
            await wrapper.vm.$nextTick();

            const intensitySlider = wrapper.find("#saoIntensity");

            await intensitySlider.setValue("0.3");
            await intensitySlider.trigger("change");
            await wrapper.vm.$nextTick();

            expect(setSaoSettingsStub.called).to.be.true;
            // eslint-disable-next-line one-var
            const callArgs = setSaoSettingsStub.getCall(0).args[1];

            expect(typeof callArgs.intensity).to.equal("number");
            expect(callArgs.intensity).to.equal(0.3);
        });
    });
});
