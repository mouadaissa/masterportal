import {expandToObjectNode, highlightObjectNodes, clearHighlightObjectNodes} from "../../utils/treeViewHelpers.js";

const actions = {
    /**
     * Initializes the picking event to highlight a picked object and to show
     * details/information right after at the right sidebar
     *
     * @param {Object} store getters object.
     * @returns {void}
     */
    initialize ({commit, dispatch, getters, rootGetters}) {
        const
            viewer = rootGetters["Modules/BimViewer/xeokitViewer"],
            scene = viewer.scene,
            treeView = rootGetters["Modules/BimViewer/xeokitPluginTreeView"];

        // Handle click on node in TreeView, if object info is active.
        viewer.cameraControl.on("picked", (event) => {
            if (getters.modeObjectInfoActive === false) {
                return;
            }

            if (event?.entity?.id !== undefined && event.entity.id !== null) {
                const parentID = rootGetters["Modules/BimViewer/relAggregatesMap"][event.entity.id],
                    parent = rootGetters["Modules/BimViewer/getObjectDataForId"](parentID),
                    selectionModeActive = rootGetters["Modules/BimViewer/selectionModeActive"],
                    previousSelectedIds = rootGetters["Modules/BimViewer/previousSelectedIds"],
                    childrenIDs = parent ? parent?.children.map(child => {
                        return child.id;
                    }) : [event.entity.id],
                    pickedId = parent ? parent.id : event.entity.id;

                if (event.entity.id !== rootGetters["Modules/BimViewer/ToolObjectInfo/pickedObjectId"]) {
                    const xRayStatus = rootGetters["Modules/BimViewer/ToolXRay/xRayStatus"];

                    // Reset all objects of the current scene
                    if (!selectionModeActive) {
                        if (xRayStatus) {
                            scene.setObjectsXRayed(scene.objectIds, true);
                        }

                        commit("Modules/BimViewer/setSelectionModeActive", true, {root: true});
                    }

                    if (previousSelectedIds.length > 0) {
                        clearHighlightObjectNodes(previousSelectedIds);

                        if (xRayStatus) {
                            scene.setObjectsXRayed(previousSelectedIds, true);
                        }

                        scene.setObjectsSelected(previousSelectedIds, false);
                    }

                    // Set only the selected object
                    scene.setObjectsXRayed(childrenIDs, false);
                    scene.setObjectsSelected(childrenIDs, true);

                    commit("Modules/BimViewer/setPreviousSelectedIds", childrenIDs, {root: true});
                    commit("setPickedObjectId", pickedId);
                    commit("setModeObjectInfoPickedObjects", Object.values(scene.selectedObjects));
                    commit("Modules/BimViewer/setToggleRightSidebar", true, {root: true});

                    expandToObjectNode(pickedId, treeView);
                    highlightObjectNodes(childrenIDs);
                }
                else {
                    commit("Modules/BimViewer/setSelectionModeActive", false, {root: true});

                    scene.setObjectsXRayed(scene.objectIds, false);
                    scene.setObjectsSelected(scene.objectIds, false);

                    commit("Modules/BimViewer/setPreviousSelectedIds", [], {root: true});
                    commit("setPickedObjectId", "");
                    commit("setModeObjectInfoPickedObjects", []);
                    commit("Modules/BimViewer/setToggleRightSidebar", false, {root: true});

                    clearHighlightObjectNodes(previousSelectedIds);
                    clearHighlightObjectNodes(childrenIDs);
                }

                // Required to refresh the "object structure" sidebar icons (visible/xRayed)
                dispatch("Modules/BimViewer/refreshLoadedModelExtraSettings", {}, {root: true});
            }
        });
    },
    /**
     * Switch picking mode of and un-select highlighted object
     *
     * @param {Object} store getters object.
     * @param {Boolean} closeSidebar Close the sidebar or not
     * @returns {void}
     */
    reset ({rootGetters, commit, dispatch}, closeSidebar = true) {
        commit("Modules/BimViewer/setSelectionModeActive", false, {root: true});

        const
            scene = rootGetters["Modules/BimViewer/xeokitViewer"].scene;

        scene.setObjectsXRayed(scene.objectIds, false);
        scene.setObjectsSelected(scene.objectIds, false);

        commit("setPickedObjectId", "");

        if (closeSidebar) {
            commit("setModeObjectInfoActive", false);
            commit("Modules/BimViewer/setToggleRightSidebar", false, {root: true});
        }

        // Required to refresh the "object structure" sidebar icons (visible/xRayed)
        dispatch("Modules/BimViewer/refreshLoadedModelExtraSettings", {}, {root: true});

        clearHighlightObjectNodes(scene.objectIds);
    }
};

export default actions;
