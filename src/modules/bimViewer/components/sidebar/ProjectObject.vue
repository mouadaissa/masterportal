<script>

export default {
    name: "ProjectObject",
    props: {
        objectData: {
            type: Object,
            required: true,
            default: null
        },
        modelId: {
            type: String,
            required: false,
            default: null
        }
    },
    data () {
        return {
            objectDataAccordeonisActive: true
        };
    },
    methods: {

    }
};
</script>

<template lang="html">
    <div class="section ProjectObject">
        <button
            :class="{
                'accordionButton': true,
                'active': objectDataAccordeonisActive
            }"
            @click="objectDataAccordeonisActive = !objectDataAccordeonisActive"
            @keyup.enter="objectDataAccordeonisActive = !objectDataAccordeonisActive"
        >
            {{ modelId }}
        </button>

        <table
            :class="{
                'propertiesTable': true,
                'active': objectDataAccordeonisActive
            }"
        >
            <tbody>
                <tr>
                    <td class="tdLabel">
                        {{ $t('modules.bimViewer.projectObject.name') }}
                    </td>
                    <td class="tdValue">
                        {{ objectData.name }}
                    </td>
                </tr>

                <tr>
                    <td class="tdLabel">
                        {{ $t('modules.bimViewer.projectObject.type') }}
                    </td>
                    <td class="tdValue">
                        {{ objectData.type }}
                    </td>
                </tr>

                <tr>
                    <td class="tdLabel">
                        {{ $t('modules.bimViewer.projectObject.id') }}
                    </td>
                    <td class="tdValue">
                        {{ objectData.id }}
                    </td>
                </tr>

                <tr>
                    <td class="tdLabel">
                        {{ $t('modules.bimViewer.projectObject.originalSystemId') }}
                    </td>
                    <td class="tdValue">
                        {{ objectData.originalSystemId }}
                    </td>
                </tr>

                <tr>
                    <td class="tdLabel">
                        {{ $t('modules.bimViewer.projectObject.entities') }}
                    </td>
                    <td class="tdValue">
                        {{ objectData._countEntities }}
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style lang="scss">
@import "~variables";

#bim-viewer {
    div.section {
        margin: 0 0 0.5rem 0;

        span.accordionHeader {
            display: block;
            color: $black;
            background-color: $light_blue;
            cursor: pointer;
            width: 100%;
            text-align: left;
            padding: 0.25rem 0.5rem;
        }

        button.accordionButton {
            margin: 0;
            color: $black;
            background-color: $light_blue;
            cursor: pointer;
            transition: all 0.3s ease-in-out;
            background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23000' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 6 6 6 6-6'/%3e%3c/svg%3e");
            background-repeat: no-repeat;
            background-position: right 0.75rem top 0.6rem;
            background-size: 1rem 0.75rem;
            width: 100%;
            text-align: left;
            border: none;
            padding: 0.25rem 0.5rem;

            &.active {
                background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23000' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m2 11 6-6 6 6'/%3e%3c/svg%3e");
            }
        }

        table.propertiesTable {
            width: 100%;
            display: none;
            box-sizing: border-box;
            border: solid 0.0625rem #DDD;

            &.active {
                display: table;
            }

            td.tdLabel {
                padding: 0.25rem;
                vertical-align: top;
                border-top: 0.0625rem solid #DDD;
                border-right: 0.0625rem solid #DDD;
                max-width: 9.375rem;
                width: 50%;
                overflow-wrap: anywhere;
            }

            td.tdValue {
                padding: 0.25rem;
                vertical-align: top;
                border-top: 0.0625rem solid #DDD;
                overflow-wrap: anywhere;
                width: 50%;

                a {
                    text-decoration: underline;
                }
            }

            tr:first-child td {
                border-top: 0;
            }
        }
    }
}
</style>
