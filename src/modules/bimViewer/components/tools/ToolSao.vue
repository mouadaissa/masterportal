<script>
import {mapGetters, mapActions} from "vuex";

import IconButton from "../../../../shared/modules/buttons/components/IconButton.vue";

export default {
    name: "ToolSao",
    components: {
        IconButton
    },
    data () {
        return {
            panelVisible: false
        };
    },
    computed: {
        ...mapGetters("Modules/BimViewer/ToolSao", ["saoStatus", "saoSettings"]),
        modeSaoStatus () {
            return this.saoStatus;
        },
        modeSaoNotSupported () {
            return this.modeSaoStatus === null;
        },
        modeSaoAriaLabel () {
            if (this.modeSaoNotSupported) {
                return this.$t("modules.bimViewer.tools.saoAriaLabelNotSupported");
            }
            else if (this.modeSaoStatus === true) {
                return this.$t("modules.bimViewer.tools.saoAriaLabelOn");
            }

            return this.$t("modules.bimViewer.tools.saoAriaLabelOff");
        }
    },
    methods: {
        ...mapActions("Modules/BimViewer/ToolSao", ["setSaoSettings"]),
        hidePanel () {
            this.panelVisible = false;
        },
        togglePanel () {
            this.panelVisible = !this.panelVisible;
        },
        changeActiveCheckbox ($event) {
            this.saoSettings.enabled = $event.target.checked;
            this.setSaoSettings(this.saoSettings);
        },
        changeBlurCheckbox ($event) {
            this.saoSettings.blur = $event.target.checked;
            this.setSaoSettings(this.saoSettings);
        },
        changeSlider ($event, field) {
            this.saoSettings[field] = Number($event.target.value);
            this.setSaoSettings(this.saoSettings);
        }
    }
};
</script>

<template>
    <div class="ToolSao">
        <IconButton
            :disabled="modeSaoNotSupported"
            :aria="modeSaoNotSupported ? '' : modeSaoAriaLabel"
            :title="modeSaoAriaLabel"
            :class-array="['btn-primary', modeSaoStatus === true ? 'bim-btn-highlight' : '']"
            :icon="modeSaoStatus ? 'bi-lightbulb' : 'bi-lightbulb-off'"
            :interaction="() => togglePanel()"
            @keydown.enter="() => togglePanel()"
        />

        <div
            v-if="panelVisible"
            id="saoMenu"
            class="dropdown-menu"
        >
            <div class="dropdown-header">
                <div>{{ $t("modules.bimViewer.tools.saoSettings") }}</div>
                <button
                    class="close-btn"
                    @click="hidePanel()"
                >
                    ×
                </button>
            </div>

            <div
                v-if="saoSettings"
                class="dropdown-content"
            >
                <!-- SAO Enable/Disable -->
                <div class="menu-item">
                    <label class="toggle-label">
                        <input
                            id="saoEnabled"
                            type="checkbox"
                            class="form-check-input"
                            :checked="saoSettings.enabled"
                            @change="changeActiveCheckbox($event)"
                        >
                        <span class="toggle-text">{{ $t("modules.bimViewer.tools.saoEnabled") }}</span>
                    </label>
                </div>

                <!-- Blend Cutoff Slider -->
                <div class="menu-item">
                    <div class="slider-row">
                        <label for="saoBlendCutoff">{{ $t("modules.bimViewer.tools.saoBlendCutoff") }}:</label>
                        <div class="slider-container">
                            <input
                                v-model="saoSettings.blendCutoff"
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                @change="changeSlider($event, 'blendCutoff')"
                            >
                            <span class="slider-value">{{ saoSettings.blendCutoff }}</span>
                        </div>
                    </div>
                </div>

                <!-- Blend Factor Slider -->
                <div class="menu-item">
                    <div class="slider-row">
                        <label for="saoBlendFactor">{{ $t("modules.bimViewer.tools.saoBlendFactor") }}:</label>
                        <div class="slider-container">
                            <input
                                id="saoBlendFactor"
                                v-model="saoSettings.blendFactor"
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                @change="changeSlider($event, 'blendFactor')"
                            >
                            <span class="slider-value">{{ saoSettings.blendFactor }}</span>
                        </div>
                    </div>
                </div>

                <!-- Intensity Slider -->
                <div class="menu-item">
                    <div class="slider-row">
                        <label for="saoIntensity">{{ $t("modules.bimViewer.tools.saoIntensity") }}:</label>
                        <div class="slider-container">
                            <input
                                id="saoIntensity"
                                v-model="saoSettings.intensity"
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                @change="changeSlider($event, 'intensity')"
                            >
                            <span class="slider-value">{{ saoSettings.intensity }}</span>
                        </div>
                    </div>
                </div>

                <!-- Scale Slider -->
                <div class="menu-item">
                    <div class="slider-row">
                        <label for="saoScale">{{ $t("modules.bimViewer.tools.saoScale") }}:</label>
                        <div class="slider-container">
                            <input
                                id="saoScale"
                                v-model="saoSettings.scale"
                                type="range"
                                min="0"
                                max="5"
                                step="0.1"
                                @change="changeSlider($event, 'scale')"
                            >
                            <span class="slider-value">{{ saoSettings.scale }}</span>
                        </div>
                    </div>
                </div>

                <!-- Kernel Radius Slider -->
                <div class="menu-item">
                    <div class="slider-row">
                        <label for="saoKernelRadius">{{ $t("modules.bimViewer.tools.saoKernelRadius") }}:</label>
                        <div class="slider-container">
                            <input
                                id="saoKernelRadius"
                                v-model="saoSettings.kernelRadius"
                                type="range"
                                min="1"
                                max="200"
                                step="1"
                                @change="changeSlider($event, 'kernelRadius')"
                            >
                            <span class="slider-value">{{ saoSettings.kernelRadius }}</span>
                        </div>
                    </div>
                </div>

                <!-- Bias Slider -->
                <div class="menu-item">
                    <div class="slider-row">
                        <label for="saoBias">{{ $t("modules.bimViewer.tools.saoBias") }}:</label>
                        <div class="slider-container">
                            <input
                                v-model="saoSettings.bias"
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                @change="changeSlider($event, 'bias')"
                            >
                            <span class="slider-value">{{ saoSettings.bias }}</span>
                        </div>
                    </div>
                </div>

                <!-- Min Resolution Slider -->
                <div class="menu-item">
                    <div class="slider-row">
                        <label for="saoMinResolution">{{ $t("modules.bimViewer.tools.saoMinResolution") }}:</label>
                        <div class="slider-container">
                            <input
                                id="saoMinResolution"
                                v-model="saoSettings.minResolution"
                                type="range"
                                min="0"
                                max="1"
                                step="0.01"
                                @change="changeSlider($event, 'minResolution')"
                            >
                            <span class="slider-value">{{ saoSettings.minResolution }}</span>
                        </div>
                    </div>
                </div>

                <!-- Num Samples Slider -->
                <div class="menu-item">
                    <div class="slider-row">
                        <label for="saoNumSamples">{{ $t("modules.bimViewer.tools.saoNumSamples") }}:</label>
                        <div class="slider-container">
                            <input
                                id="saoNumSamples"
                                v-model="saoSettings.numSamples"
                                type="range"
                                min="1"
                                max="20"
                                step="1"
                                @change="changeSlider($event, 'numSamples')"
                            >
                            <span class="slider-value">{{ saoSettings.numSamples }}</span>
                        </div>
                    </div>
                </div>

                <!-- Blur Toggle -->
                <div class="menu-item">
                    <label class="toggle-label">
                        <input
                            id="saoBlur"
                            v-model="saoSettings.blur"
                            type="checkbox"
                            class="form-check-input"
                            :checked="saoSettings.blur"
                            @change="changeBlurCheckbox($event)"
                        >
                        <span class="toggle-text">{{ $t("modules.bimViewer.tools.saoBlur") }}</span>
                    </label>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
@import "~variables";

#bim-viewer {
    div.ToolSao {
        display: flex;
        position: relative;

        div.dropdown-menu {
            display: block;
            position: absolute;
            background: rgba(255, 255, 255, 0.95);
            border: 1px solid #ddd;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            min-width: 300px;
            margin-top: 38px;
            padding: 10px;

            .dropdown-header {
                position: relative;
                margin-bottom: 15px;
                padding-bottom: 10px;
                border-bottom: 1px solid #eee;
                display: flex;
                justify-content: space-between;
                align-items: center;

                .close-btn {
                    background: none;
                    border: none;
                    font-size: 20px;
                    cursor: pointer;
                    color: #6c757d;
                    padding: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 4px;
                    transition: all 0.2s;

                    &:hover {
                        background: #e9ecef;
                        color: #495057;
                    }
                }
            }

            .dropdown-content {
                padding: 0;

                .slider-row label {
                    margin-bottom: 0;
                    min-width: 100px;
                    flex-shrink: 0;
                }

                .menu-item label {
                    display: block;
                    margin-bottom: 8px;
                    font-weight: 500;
                    color: #333;
                    font-size: 12px;

                    .toggle-text {
                        margin-left: 10px;
                    }
                }

                .menu-item {
                    margin-bottom: 8px;
                    .slider-row {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                    }

                    .slider-container {
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        flex: 1;

                        span {
                            width: 30px;
                            text-align: right;
                        }

                        input[type="range"] {
                            width: 100px;
                            color: #3C5F94;
                            flex: 1;
                            height: 4px;
                            border-radius: 2px;
                            background: #ddd;
                            outline: none;
                            -webkit-appearance: none;
                        }

                        input[type="range"]::-webkit-slider-runnable-track {
                            height: 10px;
                            -webkit-appearance: none;
                            color: #13bba4;
                            margin-top: -1px;
                        }

                        input[type="range"]::-webkit-slider-thumb {
                            width: 10px;
                            -webkit-appearance: none;
                            height: 10px;
                            cursor: ew-resize;
                            background: #434343;
                            border-radius: 50%;
                        }
                    }
                }
            }
        }
    }
}
</style>
