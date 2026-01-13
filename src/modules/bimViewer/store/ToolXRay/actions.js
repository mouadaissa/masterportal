const actions = {
    /**
     * Set and configure SAO (Scalable Ambient Obscurance)
     *
     * Depending on all given or possible keys via config.json or from vue app.
     * The XRayStatus sets currently: null=Not supported/disabled, true=On, false=Off.
     *
     * @param {Object} store  object {commit, rootGetters}
     * @param {Object} payload Passed parameters like from xRaySettings: {
     *      enabled
     * }
     * @returns {void}
     */
    setXRaySettings ({commit, rootGetters}, payload) {
        const xeokitViewer = rootGetters["Modules/BimViewer/xeokitViewer"];

        if (Object.entries(xeokitViewer.scene.selectedObjects).length > 0) {
            xeokitViewer.scene.setObjectsXRayed(xeokitViewer.scene.objectIds, payload.enabled);
            xeokitViewer.scene.setObjectsXRayed(xeokitViewer.scene.selectedObjects, false);
        }
        commit("setXRayStatus", payload.enabled);
    }
};

export default actions;
