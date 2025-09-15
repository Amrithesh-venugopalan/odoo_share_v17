/**@odoo-module **/
import { registry } from "@web/core/registry";
import { Component, useState, onMounted } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { UserSubComment } from "./user_sub_comment"

export class UserComment extends Component {
    static components ={ UserSubComment }
    static props = {
        data: { type: Object, optional: true },
    }
    setup() {
        this.orm = useService("orm");
        this.state = useState({
            subComments: [],
        });
    }
    async fetchSubComments(commentId){
        console.log("Sub comment :",commentId)
        this.state.subComments = await this.orm.searchRead("user.sub.comment", [['id','=',commentId]],['author_id',
        'comment','reply_to','timestamp']);
    }
}

UserComment.template = "odoo_share.UserComment";
