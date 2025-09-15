/**@odoo-module **/
import { registry } from "@web/core/registry";
import { Component, useState, onMounted } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";

export class UserSubComment extends Component {
    static props = {
        data: { type: Object, optional: true },
    }
    setup() {
        this.orm = useService("orm");
    }
}

UserSubComment.template = "odoo_share.UserSubComment";
