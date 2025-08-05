sap.ui.define([
    "sap/ui/core/mvc/Controller",
    'sap/ui/model/json/JSONModel'
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller,JSONModel) {
        "use strict";


        return Controller.extend("git.controller.Main", {
            onInit: function () {
                 var oModel = this.getOwnerComponent().getModel("archivos");
                 oModel.loadData(sap.ui.require.toUrl("git/model/archivos.json"));

            }
            
        });
    });