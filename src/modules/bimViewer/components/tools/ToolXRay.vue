<script>
import {mapGetters, mapActions} from "vuex";

import IconButton from "../../../../shared/modules/buttons/components/IconButton.vue";

export default {
    name: "ToolXRay",
    components: {
        IconButton
    },
    computed: {
        ...mapGetters("Modules/BimViewer/ToolXRay", ["xRayStatus"]),
        modeXRayStatus () {
            return this.xRayStatus;
        },
        modeXRayAriaLabel () {
            if (this.modeXRayStatus === true) {
                return this.$t("modules.bimViewer.tools.xRayAriaLabelOn");
            }

            return this.$t("modules.bimViewer.tools.xRayAriaLabelOff");
        }
    },
    methods: {
        ...mapActions("Modules/BimViewer/ToolXRay", ["setXRaySettings"])
    }
};
</script>

<template>
    <div class="ToolXRay">
        <IconButton
            :aria="modeXRayAriaLabel"
            :title="modeXRayAriaLabel"
            :class-array="['btn-primary', modeXRayStatus === true ? 'bim-btn-highlight' : '']"
            :icon="modeXRayStatus ? 'bi-border' : 'bi-border-all'"
            :interaction="() => setXRaySettings({enabled: !modeXRayStatus})"
        />
    </div>
</template>

<style lang="scss">
@import "~variables";

#bim-viewer {
    div.ToolXRay {
        button:disabled {
            background-color: $white;
        }

        .btn-primary:hover,
        .bim-btn-highlight,
        .bim-btn-highlight:hover {
            color: $white;
            background-color: $secondary;
        }
    }
}
</style>
