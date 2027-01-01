import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import {
    PanelBody,
    TextControl,
    SelectControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import ServerSideRender from '@wordpress/server-side-render';
import { useSelect } from '@wordpress/data';

const inputFields = [
    { attribute: 'firstName', label: 'First Name' },
    { attribute: 'lastname', label: 'Last Name' },
    { attribute: 'email', label: 'Email' },
    { attribute: 'phonenumber', label: 'Phone Number' },
    { attribute: 'birthday', label: 'Birthday' },
    { attribute: 'address', label: 'Address' },
];

export default function Edit({ attributes, setAttributes, clientId }) {
    const blockProps = useBlockProps();

    const inputOptions = useSelect(
        (select) => {
            const editor = select('core/block-editor');

            const parentId = editor.getBlockParentsByBlockName(
                clientId,
                'tsjippy-forms/formbuilder'
            )?.[0];

            if (!parentId) {
                return [];
            }

            const options = [];
            const seenNames = new Set();

            const collectInputs = (blocks) => {
                blocks.forEach((block) => {
                    if (block.clientId !== clientId) {
                        const inputName = block.attributes?.name;

                        if (
                            typeof inputName === 'string' &&
                            inputName.trim() &&
                            !seenNames.has(inputName)
                        ) {
                            seenNames.add(inputName);

                            options.push({
                                label: `${inputName} (${block.name})`,
                                value: inputName,
                            });
                        }
                    }

                    if (block.innerBlocks?.length) {
                        collectInputs(block.innerBlocks);
                    }
                });
            };

            collectInputs(editor.getBlocks(parentId));

            return options;
        },
        [clientId]
    );

    const options = [
        {
            label: __('Select an input', 'tsjippy'),
            value: '',
        },
        ...inputOptions,
    ];

    return (
        <>
            <InspectorControls>
                <PanelBody
                    title={__('Field Mapping', 'tsjippy')}
                    initialOpen={true}
                >
                    {inputFields.map(({ attribute, label }) => (
                        <SelectControl
                            key={attribute}
                            label={__(label, 'tsjippy')}
                            value={attributes[attribute] || ''}
                            options={options}
                            onChange={(value) =>
                                setAttributes({
                                    [attribute]: value,
                                })
                            }
                        />
                    ))}
                </PanelBody>
            </InspectorControls>

            <div {...blockProps}>
                This block causes the form to submit data to Mailchimp. It does not render anything on the front-end.
            </div>
        </>
    );
}