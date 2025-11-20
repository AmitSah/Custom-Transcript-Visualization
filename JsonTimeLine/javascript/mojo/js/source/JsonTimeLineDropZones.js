(function () { 
    if (!mstrmojo.plugins.JsonTimeLine) {
        mstrmojo.plugins.JsonTimeLine = {};
    }

    mstrmojo.requiresCls(
        "mstrmojo.vi.models.CustomVisDropZones",
        "mstrmojo.array"
    );

    mstrmojo.plugins.JsonTimeLine.JsonTimeLineDropZones = mstrmojo.declare(
        mstrmojo.vi.models.CustomVisDropZones,
        null,
        {
            scriptClass: "mstrmojo.plugins.JsonTimeLine.JsonTimeLineDropZones",
            cssClass: "jsontimelinedropzones",
            getCustomDropZones: function getCustomDropZones(){
  return [ 
 { 
name: "JsonAttribute", 
maxCapacity:1, 
title:"Drag JSON Attribute Here", 
allowObjectType:1
 }
 /*,
 { 
name: "Metric", 
maxCapacity:1, 
title:"Drag Metric Here", 
allowObjectType:2
 }
, { 
name: "OtherAttribute", 
maxCapacity:1, 
title:"Drag Additional Attribute Here, If any", 
allowObjectType:1
 }
 ,
 { 
name: "Tooltip", 
maxCapacity:4, 
title:"Drag Metric Here", 
allowObjectType:2
 }*/
 ];},
            shouldAllowObjectsInDropZone: function shouldAllowObjectsInDropZone(zone, dragObjects, idx, edge, context) {
 








},
            getActionsForObjectsDropped: function getActionsForObjectsDropped(zone, droppedObjects, idx, replaceObject, extras) {
 








},
            getActionsForObjectsRemoved: function getActionsForObjectsRemoved(zone, objects) { 
 








},
            getDropZoneContextMenuItems: function getDropZoneContextMenuItems(cfg, zone, object, el) {
 








}
})}());
//@ sourceURL=JsonTimeLineDropZones.js