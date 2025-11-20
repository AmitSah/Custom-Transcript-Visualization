(function () { 
    if (!mstrmojo.plugins.JsonTimeLine) {
        mstrmojo.plugins.JsonTimeLine = {};
    }

    mstrmojo.requiresCls(
        "mstrmojo.vi.models.editors.CustomVisEditorModel",
        "mstrmojo.array"
    );
	
	var $WT = mstrmojo.vi.models.editors.CustomVisEditorModel.WIDGET_TYPE;

    mstrmojo.plugins.JsonTimeLine.JsonTimeLineEditorModel = mstrmojo.declare(
        mstrmojo.vi.models.editors.CustomVisEditorModel,
        null,
        {
            scriptClass: "mstrmojo.plugins.JsonTimeLine.JsonTimeLineEditorModel",
            cssClass: "jsontimelineeditormodel",
            getCustomProperty: function getCustomProperty(){
				
				var host = this.getHost();
				
				/*var thresholdStartValue = typeof host.getProperty('thresholdStartCondition') === "undefined" ? 40 : host.getProperty('thresholdStartCondition'),
					thresholdEndValue = typeof host.getProperty('thresholdEndCondition') === "undefined" ? 75 : host.getProperty('thresholdEndCondition');
					*/
				
				return [{
                        name: "Timeline Configuration",
                        value: [
							
							{
								style: $WT.EDITORGROUP,
                                items: [									
									{
										style: $WT.LABEL,
										labelText: "Timeline Alignment",
										width: "100%",

									}, 
									{
										style: $WT.PULLDOWN,
										propertyName: "timelineAlignment",
										items: [{	name : "Center",
													value : 0
												},
												{	name : "Left",
													value : 1
												}, {
													name : "Right",
													value : 2
												}
										],
										config: {
											suppressData: true,
											callback: function () {
												host.refresh();
											}
										}
										
									}
								
								]
								
							},
							{
                                style: $WT.EDITORGROUP,
                                items: [
                                    {
                                        style: $WT.LABEL,
                                        name: "text",
                                        width: "100%",
                                        labelText: "Box Title Color"
                                    },
									{
                                        style: $WT.FILLGROUP,
                                        width: "100%",
                                        propertyName: "titleColor",
                                        config: {
                                            suppressData: true,
                                            callback: function() {
                                                host.refresh();
                                            }
                                        },
                                        items: [{
                                            childName: "fillAlpha",
                                            disabled: false
                                        }]
                                    }
									
                                    /*, 
                                    { 
                                           style: $WT.CHECKBOXANDLABEL, 
                                           propertyName: 'roundimage', 
                                           labelText: "Round Image" 
                                       }*/
                                ]
                            },
							{
                                style: $WT.EDITORGROUP,
                                items: [
                                    {
                                        style: $WT.LABEL,
                                        name: "text",
                                        width: "100%",
                                        labelText: "Box BG Color"
                                    },
									{
                                        style: $WT.FILLGROUP,
                                        width: "100%",
                                        propertyName: "boxColor",
                                        config: {
                                            suppressData: true,
                                            callback: function() {
                                                host.refresh();
                                            }
                                        },
                                        items: [{
                                            childName: "fillAlpha",
                                            disabled: false
                                        }]
                                    }
									
                                    /*, 
                                    { 
                                           style: $WT.CHECKBOXANDLABEL, 
                                           propertyName: 'roundimage', 
                                           labelText: "Round Image" 
                                       }*/
                                ]
                            },
							{
                                style: $WT.EDITORGROUP,
                                items: [
                                    {
                                        style: $WT.LABEL,
                                        name: "text",
                                        width: "100%",
                                        labelText: "Title Font Size"
                                    },
									{
                                        style: $WT.TEXTBOX,
                                        width: "100%",
                                        propertyName: "titleFontSize",
                                        config: {
                                            suppressData: true,
                                            callback: function() {
                                                host.refresh();
                                            }
                                        }
                                    }
									
                                    /*, 
                                    { 
                                           style: $WT.CHECKBOXANDLABEL, 
                                           propertyName: 'roundimage', 
                                           labelText: "Round Image" 
                                       }*/
                                ]
                            },
							{
                                style: $WT.EDITORGROUP,
                                items: [
                                    {
                                        style: $WT.LABEL,
                                        name: "text",
                                        width: "100%",
                                        labelText: "Box Content Font Size"
                                    },
									{
                                        style: $WT.TEXTBOX,
                                        width: "100%",
                                        propertyName: "contentFontSize",
                                        config: {
                                            suppressData: true,
                                            callback: function() {
                                                host.refresh();
                                            }
                                        }
                                    }
									
                                    /*, 
                                    { 
                                           style: $WT.CHECKBOXANDLABEL, 
                                           propertyName: 'roundimage', 
                                           labelText: "Round Image" 
                                       }*/
                                ]
                            },
							{
                                style: $WT.EDITORGROUP,
                                items: [
                                    {
                                        style: $WT.LABEL,
                                        name: "text",
                                        width: "100%",
                                        labelText: "Line Color"
                                    },
									{
                                        style: $WT.FILLGROUP,
                                        width: "100%",
                                        propertyName: "lineColor",
                                        config: {
                                            suppressData: true,
                                            callback: function() {
                                                host.refresh();
                                            }
                                        },
                                        items: [{
                                            childName: "fillAlpha",
                                            disabled: false
                                        }]
                                    }
									
                                    /*, 
                                    { 
                                           style: $WT.CHECKBOXANDLABEL, 
                                           propertyName: 'roundimage', 
                                           labelText: "Round Image" 
                                       }*/
                                ]
                            },
							{
                                style: $WT.EDITORGROUP,
                                items: [
                                    {
                                        style: $WT.LABEL,
                                        name: "text",
                                        width: "100%",
                                        labelText: "Line Width"
                                    },
									{
                                        style: $WT.TEXTBOX,
                                        width: "100%",
                                        propertyName: "lineWidth",
                                        config: {
                                            suppressData: true,
                                            callback: function() {
                                                host.refresh();
                                            }
                                        }
                                    }
									
                                    /*, 
                                    { 
                                           style: $WT.CHECKBOXANDLABEL, 
                                           propertyName: 'roundimage', 
                                           labelText: "Round Image" 
                                       }*/
                                ]
                            },
							{
                                style: $WT.EDITORGROUP,
                                items: [
                                    {
                                        style: $WT.LABEL,
                                        name: "text",
                                        width: "100%",
                                        labelText: "Circle Width"
                                    },
									{
                                        style: $WT.TEXTBOX,
                                        width: "100%",
                                        propertyName: "circleWidth",
                                        config: {
                                            suppressData: true,
                                            callback: function() {
                                                host.refresh();
                                            }
                                        }
                                    }
									
									
                                    /*, 
                                    { 
                                           style: $WT.CHECKBOXANDLABEL, 
                                           propertyName: 'roundimage', 
                                           labelText: "Round Image" 
                                       }*/
                                ]
                            }
							,
							{
                                style: $WT.EDITORGROUP,
                                items: [
                                    {
                                        style: $WT.LABEL,
                                        name: "text",
                                        width: "100%",
                                        labelText: "Circle Height"
                                    },
									{
                                        style: $WT.TEXTBOX,
                                        width: "100%",
                                        propertyName: "circleHeight",
                                        config: {
                                            suppressData: true,
                                            callback: function() {
                                                host.refresh();
                                            }
                                        }
                                    }
									
									
                                    /*, 
                                    { 
                                           style: $WT.CHECKBOXANDLABEL, 
                                           propertyName: 'roundimage', 
                                           labelText: "Round Image" 
                                       }*/
                                ]
                            }
							
							
                        ]
                    }					
					
                    
                ];






}
})}());
//@ sourceURL=JsonTimeLineEditorModel.js