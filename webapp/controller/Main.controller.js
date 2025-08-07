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

            },
            onFilterSubmit: function (oEvent) {
                // Get the table reference
                var oTable = this.byId("_IDGenTable");
                var oBinding = oTable.getBinding("rows");
    
                // Create a filter (e.g., based on a search field input)
                var sQuery = oEvent.getParameter("newValue"); // Or from a search field
                var aFilters = [];
    
                if (sQuery) {
                    aFilters.push(new Filter("FullName", FilterOperator.Contains, sQuery));
                }
    
                // Apply the filter to the table's binding
                oBinding.filter(aFilters);
            }
        });
    });