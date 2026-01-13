const actions = {
    /**
     * Set and configure SAO (Scalable Ambient Obscurance)
     *
     * Depending on all given or possible keys via config.json or from vue app.
     * The SaoStatus sets currently: null=Not supported/disabled, true=On, false=Off.
     *
     * @param {Object} store  object {commit, rootGetters}
     * @param {Object} payload Passed parameters like from saoSettings: {
     *      enabled, intensity, bias, scale, minResolution, numSamples, kernelRadius, blendCutoff, blendFactor, blur
     * }
     * @returns {void}
    */
    setSaoSettings ({commit, rootGetters}, payload) {
        const xeokitViewer = rootGetters["Modules/BimViewer/xeokitViewer"],
            selectedSceneConfig = rootGetters["Modules/BimViewer/sceneConfigSelected"],
            storageKey = `bimViewerToolSaoSettings-${selectedSceneConfig.id}`,
            storageValue = localStorage.getItem(storageKey),

            // If no payload provided (undefined, null, or empty object), try to load from localStorage
            isEmptyPayload = payload === undefined || payload === null ||
                (typeof payload === "object" && Object.keys(payload).length === 0);

        let saoStatus = null,
            userPayload = payload;

        if (isEmptyPayload && storageValue !== null) {
            userPayload = JSON.parse(storageValue);
        }

        // Save the payload to localStorage if it exists
        if (userPayload !== undefined && userPayload !== null) {
            localStorage.setItem(storageKey, JSON.stringify(userPayload));
        }

        if (userPayload !== undefined && userPayload !== null && xeokitViewer.scene.sao.supported) {
            //  Set settings from config or vue app if given and supported
            if (userPayload.enabled !== undefined) {
                xeokitViewer.scene.sao.enabled = userPayload.enabled;
                saoStatus = userPayload.enabled !== false;
            }

            if (userPayload.intensity !== undefined) {
                xeokitViewer.scene.sao.intensity = userPayload.intensity;
            }

            if (userPayload.bias !== undefined) {
                xeokitViewer.scene.sao.bias = userPayload.bias;
            }

            if (userPayload.scale !== undefined) {
                xeokitViewer.scene.sao.scale = userPayload.scale;
            }

            if (userPayload.minResolution !== undefined) {
                xeokitViewer.scene.sao.minResolution = userPayload.minResolution;
            }

            if (userPayload.numSamples !== undefined) {
                xeokitViewer.scene.sao.numSamples = userPayload.numSamples;
            }

            if (userPayload.kernelRadius !== undefined) {
                xeokitViewer.scene.sao.kernelRadius = userPayload.kernelRadius;
            }

            if (userPayload.blendCutoff !== undefined) {
                xeokitViewer.scene.sao.blendCutoff = userPayload.blendCutoff;
            }

            if (userPayload.blendFactor !== undefined) {
                xeokitViewer.scene.sao.blendFactor = userPayload.blendFactor;
            }

            if (userPayload.blur !== undefined) {
                xeokitViewer.scene.sao.blur = userPayload.blur;
            }
        }
        else if (xeokitViewer.scene.sao.supported !== true) {
            saoStatus = null;
        }
        else {
            saoStatus = false;
        }

        commit("setSaoStatus", saoStatus);
        commit("setSaoSettings", userPayload);
    }
};

export default actions;
