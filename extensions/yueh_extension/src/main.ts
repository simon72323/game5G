import path from "path";

/**
 * @en Registration method for the main process of Extension
 * @zh 为扩展的主进程的注册方法
 */
export const methods: { [key: string]: (...any: any) => any } = {
    
    // 切換物件顯示狀態
    async changeActive() {
        
        let selectedUuids = Editor.Selection.getSelected( "node" );
        let nodes: any[] = [];

        for ( let uuid of selectedUuids )
            nodes.push( await Editor.Message.request("scene", "query-node", uuid) );

        nodes.forEach( async (node: any) => {
            
            node.active.value = !node.active.value;
            await Editor.Message.send( "scene", "set-property", {

                uuid: node.uuid.value, 
                path: "active", 
                dump: node.active
            } );
        } );

    },
};

/**
 * @en Hooks triggered after extension loading is complete
 * @zh 扩展加载完成后触发的钩子
 */
export function load() { 
    console.log('yueh_extension load');
}

/**
 * @en Hooks triggered after extension uninstallation is complete
 * @zh 扩展卸载完成后触发的钩子
 */
export function unload() { 
    console.log('yueh_extension unload');
}