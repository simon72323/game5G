"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unload = exports.load = exports.methods = void 0;
/**
 * @en Registration method for the main process of Extension
 * @zh 为扩展的主进程的注册方法
 */
exports.methods = {
    // 切換物件顯示狀態
    async changeActive() {
        let selectedUuids = Editor.Selection.getSelected("node");
        let nodes = [];
        for (let uuid of selectedUuids)
            nodes.push(await Editor.Message.request("scene", "query-node", uuid));
        nodes.forEach(async (node) => {
            node.active.value = !node.active.value;
            await Editor.Message.send("scene", "set-property", {
                uuid: node.uuid.value,
                path: "active",
                dump: node.active
            });
        });
    },
};
/**
 * @en Hooks triggered after extension loading is complete
 * @zh 扩展加载完成后触发的钩子
 */
function load() {
    console.log('yueh_extension load');
}
exports.load = load;
/**
 * @en Hooks triggered after extension uninstallation is complete
 * @zh 扩展卸载完成后触发的钩子
 */
function unload() {
    console.log('yueh_extension unload');
}
exports.unload = unload;
