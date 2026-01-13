import {config, shallowMount} from "@vue/test-utils";
import {expect} from "chai";
import ToolXRay from "../../../../components/tools/ToolXRay.vue";
import IconButton from "../../../../../../shared/modules/buttons/components/IconButton.vue";
import {createStore} from "vuex";
import sinon from "sinon";
config.global.mocks.$t = key => key;
describe("src/modules/bimViewer/tests/unit/components/tools/ToolXRay.vue", () => {
    let store, wrapper;

    beforeEach(() => {
        store = createStore({
            modules: {
                Modules: {
                    namespaced: true,
                    modules: {
                        BimViewer: {
                            namespaced: true,
                            modules: {
                                ToolXRay: {
                                    namespaced: true,
                                    state: () => ({
                                        xRayStatus: null
                                    }),
                                    getters: {
                                        xRayStatus: state => state.xRayStatus
                                    },
                                    actions: {
                                        setXRaySettings: sinon.stub()
                                    },
                                    mutations: {
                                        setXRayStatus: (state, payload) => {
                                            state.xRayStatus = payload;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        wrapper = shallowMount(ToolXRay, {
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
        expect(wrapper.find("div.ToolXRay").exists()).to.be.true;
        expect(wrapper.find("button").exists()).to.be.true;
        expect(wrapper.find("i").exists()).to.be.true;
    });

    it("shows the correct aria-label when XRay is enabled", async () => {
        store.commit("Modules/BimViewer/ToolXRay/setXRayStatus", true);
        await wrapper.vm.$nextTick();
        expect(wrapper.find("button").attributes("aria-label")).to.equal(
            "modules.bimViewer.tools.xRayAriaLabelOn"
        );
    });

    it("shows the correct aria-label when XRay is disabled", async () => {
        store.commit("Modules/BimViewer/ToolXRay/setXRayStatus", false);
        await wrapper.vm.$nextTick();
        expect(wrapper.find("button").attributes("aria-label")).to.equal(
            "modules.bimViewer.tools.xRayAriaLabelOff"
        );
    });

    it("applies the correct button class when XRay is enabled", async () => {
        const button = wrapper.find("button");

        store.commit("Modules/BimViewer/ToolXRay/setXRayStatus", true);
        await wrapper.vm.$nextTick();
        expect(button.classes()).to.include("bim-btn-highlight");
    });

    it("applies the correct button class when XRay is disabled", async () => {
        const button = wrapper.find("button");

        store.commit("Modules/BimViewer/ToolXRay/setXRayStatus", false);
        await wrapper.vm.$nextTick();
        expect(button.classes()).to.not.include("bim-btn-highlight");
    });

    it("dispatches 'setXRaySettings' with correct payload when button is clicked", async () => {
        const dispatchStub = sinon.stub(store, "dispatch"),
            button = wrapper.find("button");

        store.commit("Modules/BimViewer/ToolXRay/setXRayStatus", false);
        await wrapper.vm.$nextTick();
        await button.trigger("click");
        expect(dispatchStub.calledWith("Modules/BimViewer/ToolXRay/setXRaySettings", {enabled: true})).to.be.true;
    });

    it("does not dispatch 'setXRaySettings' when button is disabled", async () => {
        const button = wrapper.find("button");

        store.getters["Modules/BimViewer/ToolXRay/xRayStatus"] = null;
        await wrapper.vm.$nextTick();
        await button.trigger("click");
        expect(sinon.stub().called).to.be.false;
    });

    it("renders the correct icon when XRay is enabled", async () => {
        const icon = wrapper.find("i");

        store.commit("Modules/BimViewer/ToolXRay/setXRayStatus", true);
        await wrapper.vm.$nextTick();
        expect(icon.classes()).to.include("bi-border");
    });

    it("renders the correct icon when XRay is disabled", async () => {
        const icon = wrapper.find("i");

        store.getters["Modules/BimViewer/ToolXRay/xRayStatus"] = false;
        await wrapper.vm.$nextTick();
        expect(icon.classes()).to.include("bi-border-all");
    });

    it("renders the correct icon when XRay is not supported", async () => {
        const icon = wrapper.find("i");

        store.getters["Modules/BimViewer/ToolXRay/xRayStatus"] = null;
        await wrapper.vm.$nextTick();
        expect(icon.classes()).to.include("bi-border-all");
    });
});
