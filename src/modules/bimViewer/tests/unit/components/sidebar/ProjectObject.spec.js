import {config, shallowMount} from "@vue/test-utils";
import {expect} from "chai";
import ProjectObject from "../../../../components/sidebar/ProjectObject.vue";
import {createStore} from "vuex";
import sinon from "sinon";

config.global.mocks.$t = key => key;

describe("src/modules/bimViewer/tests/unit/components/sidebar/ProjectObject.spec.js", () => {
    let store,
        wrapper;

    beforeEach(() => {
        store = createStore({
            modules: {
                Modules: {
                    namespaced: true,
                    modules: {
                        BimViewer: {
                            namespaced: true,
                            modules: {},
                            getters: {}
                        }
                    }
                }
            }
        });

        wrapper = shallowMount(ProjectObject, {
            global: {
                plugins: [store]
            },
            props: {
                objectData: {
                    name: "Object Name",
                    id: "objectId",
                    originalSystemId: "originalSystemId",
                    _countEntities: 1,
                    type: "objectType"
                },
                modelId: "modelId"
            }
        });
    });

    afterEach(() => {
        sinon.restore();
        wrapper.unmount();
    });

    it("renders the base component", () => {
        expect(wrapper.find("div.ProjectObject").exists()).to.be.true;
    });

    it("displays the correct object name", () => {
        const tdValues = wrapper.findAll(".tdValue"),
            nameTd = tdValues.find(td => td.text() === wrapper.props().objectData.name);

        expect(nameTd).to.exist;
    });

    it("displays the correct object type", () => {
        const tdValues = wrapper.findAll(".tdValue"),
            typeTd = tdValues.find(td => td.text() === wrapper.props().objectData.type);

        expect(typeTd).to.exist;
    });

    it("displays the correct object ID", () => {
        const tdValues = wrapper.findAll(".tdValue"),
            idTd = tdValues.find(td => td.text() === wrapper.props().objectData.id);

        expect(idTd).to.exist;
    });

    it("displays the correct original system ID", () => {
        const tdValues = wrapper.findAll(".tdValue"),
            originalSystemIdTd = tdValues.find(td => td.text() === wrapper.props().objectData.originalSystemId);

        expect(originalSystemIdTd).to.exist;
    });

    it("displays the correct entity count", () => {
        const tdValues = wrapper.findAll(".tdValue"),
            countEntitiesTd = tdValues.find(td => td.text() === wrapper.props().objectData._countEntities.toString());

        expect(countEntitiesTd).to.exist;
    });
});
