sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {

    "use strict";

    return Controller.extend("com.zproject.controller.View1", {

        onInit: function () {
        },

        // CREATE BUTTON
        onCreatePress: function () {
            this.sMode = "CREATE";
            this.openFragment();
        },

        // UPDATE BUTTON
        onUpdatePress: function () {
            var oTable = this.byId("idTable");
            var oSelected = oTable.getSelectedItem();
            if (!oSelected) {
                MessageBox.warning("Please select a row");
                return;
            }
            this.sMode = "UPDATE";
            this.openFragment();
            var oData = oSelected.getBindingContext().getObject();
            sap.ui.getCore().byId("idProdid").setValue(oData.Prodid);
            sap.ui.getCore().byId("idProdname").setValue(oData.Prodname);
            sap.ui.getCore().byId("idCost").setValue(oData.Cost);
            sap.ui.getCore().byId("idProdid").setEditable(false);
        },

        // DELETE BUTTON
        onDeletePress: function () {
            var oTable = this.byId("idTable");
            var oSelected = oTable.getSelectedItem();
            if (!oSelected) {
                MessageBox.warning("Please select a row");
                return;
            }
            var oData = oSelected.getBindingContext().getObject();
            var sPath = "/ProductsSet(" + oData.Prodid + ")";
            var oModel = this.getView().getModel();
            oModel.remove(sPath, {
                success: function () {
                    MessageToast.show("Deleted Successfully");
                },
                error: function () {
                    MessageToast.show("Delete Failed");
                }
            });
        },

        // OPEN FRAGMENT
        openFragment: function () {
            if (!this.pDialog) {
                this.pDialog = sap.ui.xmlfragment("com.zproject.fragment.Product", this);
                this.getView().addDependent(this.pDialog);
            }
            this.pDialog.open();
        },

        // SAVE BUTTON
        onSave: function () {
            var oModel = this.getView().getModel();
            var iProdid = parseInt(sap.ui.getCore().byId("idProdid").getValue());
            var sProdname = sap.ui.getCore().byId("idProdname").getValue();
            var iCost = parseInt(sap.ui.getCore().byId("idCost").getValue());
            var oPayload = {
                Prodid: iProdid,
                Prodname: sProdname,
                Cost: iCost
            };

            // CREATE
            if (this.sMode === "CREATE") {
                oModel.create("/ProductsSet", oPayload, {
                    success: function () {
                        MessageToast.show("Created Successfully");
                    },
                    error: function () {
                        MessageToast.show("Create Failed");
                    }
                });
            }

            // UPDATE
            else if (this.sMode === "UPDATE") {
                var sPath = "/ProductsSet(" + iProdid + ")";
                oModel.update(sPath, oPayload, {
                    success: function () {
                        MessageToast.show("Updated Successfully");
                    },
                    error: function () {
                        MessageToast.show("Update Failed");
                    }
                });
            }
            this.pDialog.close();
            this.clearFields();
        },

        // CANCEL
        onCancel: function () {
            this.pDialog.close();
            this.clearFields();
        },

        // CLEAR INPUTS
        clearFields: function () {
            sap.ui.getCore().byId("idProdid").setValue("");
            sap.ui.getCore().byId("idProdname").setValue("");
            sap.ui.getCore().byId("idCost").setValue("");
            sap.ui.getCore().byId("idProdid").setEditable(true);
        }

    });

});