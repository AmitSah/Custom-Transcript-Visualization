//Developed by Amit Kumar Sah - amit.sah@t-systems.com / amitkumars954@gmail.com

(function () { 
    if (!mstrmojo.plugins.JsonTimeLine) {
        mstrmojo.plugins.JsonTimeLine = {};
    }

    mstrmojo.requiresCls(
        "mstrmojo.CustomVisBase",
        "mstrmojo.models.template.DataInterface",
        "mstrmojo.vi.models.editors.CustomVisEditorModel"
    );
	
	//Adding reference of properties
	
	mstrmojo.plugins.JsonTimeLine.NM_PROPERTIES = {
        timelineAlignment: 'timelineAlignment',
		titleColor: 'titleColor',
        boxColor: 'boxColor',        
        titleFontSize: 'titleFontSize',
        contentFontSize: 'contentFontSize',
        lineColor: 'lineColor',
		lineWidth: 'lineWidth',
		circleWidth: 'circleWidth',
		circleHeight: 'circleHeight'
		
    };
	

    mstrmojo.plugins.JsonTimeLine.JsonTimeLine = mstrmojo.declare(
        mstrmojo.CustomVisBase,
        null,
        {
            scriptClass: "mstrmojo.plugins.JsonTimeLine.JsonTimeLine",
            cssClass: "jsontimeline",
            errorMessage: "There is either not enough data (i.e min 2 category value) to display the visualization or an error occurred while executing the visualization.",
            errorDetails: "This visualization requires one attributes and one metric.",
            externalLibraries: [{url: (mstrApp.getPluginsRoot && mstrApp.getPluginsRoot() || "../plugins/") +"JsonTimeLine/lib/jquery.js"},
			{url: (mstrApp.getPluginsRoot && mstrApp.getPluginsRoot() || "../plugins/") +"JsonTimeLine/lib/timelinescript.js"}], //Using V5.7 of D3 Library
            useRichTooltip: false,
            reuseDOMNode: false,
            supportNEE: true,
            plot:function(){
				
				//debugger;
				//alert("Hi");
				var me = this;
				
				//remove any object which was ceated in early render
				if(me.domNode.childNodes.length===1){

                    me.domNode.removeChild(me.domNode.childNodes[0]);
                }
				
				//Seeting up default property Value
				me.setDefaultPropertyValues({
                    //indextype : "" , 
                    //labelfont: { fontSize: '18pt', fontFamily: 'Arial', fontWeight : 'false' , fontColor: '#202020' } , 
                    //valuefont: {fontSize: '18pt',fontFamily: 'Arial',fontWeight : 'false' , fontColor: '#333333' } , 
                    //chgfont : {fontSize: '18pt',fontFamily: 'Arial',fontWeight : 'false' , fontColor: '#333333' } , 
                    // chgvaluefont: {fontSize: '18pt',fontFamily: 'Arial',fontWeight : 'false' , fontColor: '#141414' } , 
					timelineAlignment: 0,
                    titleColor: {
                        fillColor: "#de3163",
                        fillAlpha: 100
                    },
					
                    boxColor: {
                        fillColor: "#ffffff",
                        fillAlpha: 100
                    },					
					titleFontSize: 0.05,
					contentFontSize: 0.06,					
					lineColor: {
                        fillColor: "#58d68e",
                        fillAlpha: 100
                    },
					lineWidth: 7,
					circleWidth: 35,
					circleHeight: 35
					
                });

				//Initializing the property values
                var NM_PROPERTIES = mstrmojo.plugins.JsonTimeLine.NM_PROPERTIES,
					
					propTimelineAlignment = me.getProperty(NM_PROPERTIES.timelineAlignment),
					
					propTitleColor = me.getProperty(NM_PROPERTIES.titleColor).fillColor,
                    propTitleColorA = me.getProperty(NM_PROPERTIES.titleColor).fillAlpha,					                
					
					propBoxColor = me.getProperty(NM_PROPERTIES.boxColor).fillColor,
                    propBoxColorA = me.getProperty(NM_PROPERTIES.boxColor).fillAlpha,
					
					propTitleFontSize = me.getProperty(NM_PROPERTIES.titleFontSize),
					
					propContentFontSize = me.getProperty(NM_PROPERTIES.contentFontSize),
					
					propLineColor = me.getProperty(NM_PROPERTIES.lineColor).fillColor,
                    propLineColorA = me.getProperty(NM_PROPERTIES.lineColor).fillAlpha,
					
					propLineWidth = me.getProperty(NM_PROPERTIES.lineWidth),
					
					propCircleWidth = me.getProperty(NM_PROPERTIES.circleWidth),
					
					propCircleHeight = me.getProperty(NM_PROPERTIES.circleHeight);

                var isDocument = me.zonesModel;//undefined if it's a document
				
				/*
				alert(propTitleColor);
				alert(propBoxColor);
				alert(propTitleFontSize);
				alert(propContentFontSize);
				alert(propLineColor);
				
				alert(propCircleWidth);
				alert(propCircelHeight);
				*/
				//alert(typeof(propLineWidth));
				
				//setting the vis area to plot
				var gridID = me.domNode.id;
                gridID = gridID.replace(/\*/g,'\\*');
                
                var gridIDSplit = gridID.split("*");
                var len = gridIDSplit[2].length;
                var TimelineSuffixID =gridIDSplit[2].substring((len-5),(len-1));
                
                var height1=parseInt($("#"+gridID).css('height'));  //Get grid height
                var width1=parseInt($("#"+gridID).css('width'));    //Get grid width 
                var top1=parseInt(me.top);
                var left1=parseInt(me.left);
                
                $("#"+gridID).css('height',height1);
                $("#"+gridID).css('width', width1); 
                $("#"+gridID).css('top', top1);
                $("#"+gridID).css('left', left1);

                var renderTimelinePadding={top: 5, right:5, bottom:5,left:5},
                //renderTimelineWidth=parseInt(me.width,10) - renderTimelinePadding.left - renderTimelinePadding.right,
                //renderTimelineHeight=parseInt(me.height,10) - renderTimelinePadding.top - renderTimelinePadding.bottom;
				renderTimelineWidth=parseInt(me.width,10) - renderTimelinePadding.left - renderTimelinePadding.right,
                renderTimelineHeight=parseInt(me.height,10) - renderTimelinePadding.top - renderTimelinePadding.bottom;
				
				//create outer div container where we will add section element of timeline
				var html = document.createElement('div');
                html.setAttribute('id','renderTimeline'+TimelineSuffixID);
                html.setAttribute("style", "padding:"+0+"px; width:"+ renderTimelineWidth+"px; height:"+renderTimelineHeight+"px;");
				
				$("#"+gridID).css('overflow-x', 'scroll');
				$("#"+gridID).css('overflow-y', 'scroll');
				$("#"+gridID).css('scroll-behavior', 'smooth');
				
                //debugger;
				
				var section = document.createElement('section');
				section.setAttribute('class','timeline');
                section.setAttribute('id','renderSectionTimeline'+TimelineSuffixID);
				//section.setAttribute("style", "overflow-x: scroll;overflow-y: scroll;scroll-behavior: smooth;");
				
				var ul = document.createElement('ul');
				//ul.setAttribute("style", "overflow-x: scroll;overflow-y: scroll;scroll-behavior: smooth;");
				
				html.appendChild(section);
				section.appendChild(ul);
				
				$('#' + gridID).append(html);
				
				var rows = me.dataInterface.getTotalRows();
				
				var timelineData = [];
				for (i = 0; i < rows; i++) { 
					timelineData.push({
						timelineJson: JSON.parse(me.dataInterface.getRowHeaders(i).getHeader(0).getName())
					})
				}
				
				
				var conversationLen = timelineData [0].timelineJson.messages.length;
				var boxwidth = width1/2.6;
				var boxleft = -(width1/2.6 + 42);
				
				for (i=0; i< conversationLen; i++)
				{
					
					var li = document.createElement('li');
					li.setAttribute("style", "width:"+propLineWidth+"px;background-color:"+propLineColor+";");
					
					
					var elementi = document.createElement('i');
					elementi.setAttribute('class','fa-brands');
					elementi.setAttribute("style", "width:"+propCircleWidth+"px;height:"+propCircleHeight+"px;");
					
					//var imgTag = document.createElement('img');
					//imgTag.setAttribute('width',(propCircleWidth-17));
					//imgTag.setAttribute('height',(propCircleWidth-17));
					//imgTag.setAttribute('src','../style/images/ThinkCell_Icon.png');
					
					var contentDiv = document.createElement('div');
					contentDiv.setAttribute("style", "width:"+ boxwidth+"px;background-color:"+propBoxColor+";");
					
					var arrowDiv = document.createElement('div');
					
					if(timelineData [0].timelineJson.messages[i].align == "left" && propTimelineAlignment ==0) //center
					{
						contentDiv.setAttribute('class','box left');
						contentDiv.setAttribute("style", "left:"+ boxleft+"px;width:"+ boxwidth+"px;background-color:"+propBoxColor+";");
						
						arrowDiv.setAttribute('class','arrow-right');
						arrowDiv.setAttribute("style", "border-left: 15px solid"+propTitleColor+";opacity:"+(propTitleColorA/100)+";");
					}
					else if (timelineData [0].timelineJson.messages[i].align == "right" && propTimelineAlignment ==0) //center
					{
						contentDiv.setAttribute('class','box right');
						arrowDiv.setAttribute('class','arrow-left');
						arrowDiv.setAttribute("style", "border-right: 15px solid"+propTitleColor+";opacity:"+(propTitleColorA/100)+";");
					}
					else if (propTimelineAlignment == 1)//left align
					{
						li.setAttribute("style", "margin-left: 30px;width:"+propLineWidth+"px;background-color:"+propLineColor+";");
						contentDiv.setAttribute('class','box right');
						arrowDiv.setAttribute('class','arrow-left');
						arrowDiv.setAttribute("style", "border-right: 15px solid"+propTitleColor+";opacity:"+(propTitleColorA/100)+";");
						contentDiv.setAttribute("style", "left:"+ 40+"px;width:"+ (width1 - 110)+"px;background-color:"+propBoxColor+";");
					}
					else //right align
					{
						li.setAttribute("style", "margin-right: 30px;width:"+propLineWidth+"px;background-color:"+propLineColor+";");
						contentDiv.setAttribute('class','box left');						
						arrowDiv.setAttribute('class','arrow-right');
						arrowDiv.setAttribute("style", "border-left: 15px solid"+propTitleColor+";opacity:"+(propTitleColorA/100)+";");
						contentDiv.setAttribute("style", "left:-"+ (width1 - (width1*0.12))+"px;width:"+ (width1 - (width1*0.19))+"px;background-color:"+propBoxColor+";");
					}
					
					
					var contentH3 = document.createElement('h3');
					contentH3.setAttribute('class','timelinetitle');
					contentH3.setAttribute("style", "font-Size:"+ parseInt(boxwidth*propTitleFontSize)+"px;background-color:"+propTitleColor+";opacity:"+(propTitleColorA/100)+";");					
					
					var contentSpan = document.createElement('span');
					contentSpan.setAttribute('class','timelinetitlespan');
					contentSpan.innerHTML += timelineData [0].timelineJson.messages[i].timestampUsec;
					contentSpan.setAttribute("style", "font-Size:"+ parseInt(boxwidth*propTitleFontSize)+"px;");
					
					//var contentH3 = $("<h3 class='title'><span class='year'>"+timelineData [0].timelineJson.messages[i].timestampUsec+"</span>"+timelineData [0].timelineJson.messages[i].userId+"</h3>");
                    //$('#' + gridID).append(minWidthError); 
					
					var contentP = document.createElement('p');
					contentP.innerHTML += timelineData [0].timelineJson.messages[i].content;
					contentP.setAttribute("style", "font-Size:"+ parseInt(boxwidth*propContentFontSize)+"px;");
					//contentP.html("Hello");
					//contentP.html(timelineData [0].timelineJson.messages[i].content);
					//alert(timelineData [0].timelineJson.messages[i].content);
					
					li.appendChild(elementi);
					//elementi.appendChild(imgTag);
					li.appendChild(contentDiv);
					contentDiv.appendChild(arrowDiv);
					contentDiv.appendChild(contentH3);
					contentH3.appendChild(contentSpan);
					contentDiv.appendChild(contentP);				
					
					ul.appendChild(li);
					contentH3.innerHTML += timelineData [0].timelineJson.messages[i].userId;				
					
					
				}
			
			/*
			var root = document.querySelector(":root"); //grabbing the root element
			
			root.style.setProperty("--pseudo-rightbackgroundcolor", 'transparent '+propTitleColor);
			root.style.setProperty("--pseudo-leftbackgroundcolor", 'transparent '+propTitleColor);
			root.style.setProperty("--pseudo-rightopacity", (propTitleColorA/100));
			root.style.setProperty("--pseudo-leftopacity", (propTitleColorA/100));
			
			
			//Seeting the pseudoElement background-color
			var boxRight = document.getElementsByClassName("right");
			var boxLeft = document.getElementsByClassName("left");
			
			
			
			function changePseudo(pseudoElement,variable)
			{
				
				for(i=0;i<pseudoElement.length;i++)
				{
					var elementBefore = window.getComputedStyle(pseudoElement[i], "::before");
					console.log(elementBefore.backgroundColor); // getting the background color
					pseudoElement[i].style.setProperty(variable,'transparent '+propTitleColor);
				}
			}
			
			changePseudo(boxRight,'--liBeforeRightBackColor');
			changePseudo(boxLeft,'--liBeforeLeftBackColor');
			*/

}})}());
//@ sourceURL=JsonTimeLine.js
//Developed by Amit Kumar Sah - amit.sah@t-systems.com / amitkumars954@gmail.com