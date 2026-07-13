sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
],
function (Controller, JSONModel, MessageToast) {

    "use strict";


    return Controller.extend(
        "com.demo.leaveapproval.project1.controller.View1",
        {


        onInit: function () {


            var oLeaveModel = new JSONModel();


            var sPath = sap.ui.require.toUrl(
                "com/demo/leaveapproval/project1/model/leaveData.json"
            );


            oLeaveModel.loadData(sPath);


            oLeaveModel.attachRequestCompleted(function(){

                console.log(
                    "JSON Loaded:",
                    oLeaveModel.getData()
                );

            });


            oLeaveModel.attachRequestFailed(function(){

                console.log(
                    "JSON Loading Failed"
                );

            });


            this.getView().setModel(
                oLeaveModel,
                "leaveModel"
            );


        },


        onApprove:function(oEvent){


            var oContext =
                oEvent.getSource()
                .getBindingContext("leaveModel");


            var employee =
                oContext.getObject();


            employee.status = "Approved";


            this.getView()
                .getModel("leaveModel")
                .refresh(true);


            MessageToast.show(
                employee.employeeName +
                " Leave Approved"
            );


        },



        onReject:function(oEvent){


            var oContext =
                oEvent.getSource()
                .getBindingContext("leaveModel");


            var employee =
                oContext.getObject();


            employee.status = "Rejected";


            this.getView()
                .getModel("leaveModel")
                .refresh(true);


            MessageToast.show(
                employee.employeeName +
                " Leave Rejected"
            );


        }


    });

}); 