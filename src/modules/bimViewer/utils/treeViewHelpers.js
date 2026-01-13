/* eslint-disable one-var */

/**
 * Expands the tree view to make the node with the given object ID visible.
 */
export function expandToObjectNode (objectId, treeView) {
    const node = treeView._objectNodes[objectId];

    if (!node) {
        return;
    }

    const nodeId = node.nodeId;
    const switchElement = treeView._renderService.getSwitchElement(nodeId);

    if (switchElement) {
        treeView._expandSwitchElement(switchElement);
        switchElement.scrollIntoView();
    }
    else {
        const path = [];

        path.unshift(node);
        let parent = node.parent;

        while (parent) {
            path.unshift(parent);
            parent = parent.parent;
        }

        for (let i = 0, len = path.length; i < len; i++) {
            const element = treeView._renderService.getSwitchElement(path[i].nodeId);

            if (element) {
                treeView._expandSwitchElement(element);
            }
        }
    }
}

/**
 * Sets the highlighted state of the object node in the tree view and scrolls it into view.
 */
export function highlightObjectNodes (objectIds) {
    objectIds.forEach(objectId => {
        const domElement = document.getElementById(`tree-0-${objectId}`);

        if (!domElement) {
            return;
        }

        domElement.scrollIntoView({block: "center"});

        domElement.classList.add("tree-object-highlighted");
    });
}

/**
 * Clears the highlighted state of the object node in the tree view.
 */
export function clearHighlightObjectNodes (objectIds) {
    objectIds.forEach(objectId => {
        const domElement = document.getElementById(`tree-0-${objectId}`);

        if (domElement) {
            domElement.classList.remove("tree-object-highlighted");
        }
    });
}
