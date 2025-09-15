/**@odoo-module **/
import { registry } from "@web/core/registry";
import { Component, useState, onMounted } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";

export class UserPost extends Component {
    static props = {
        data: { type: Object, optional: true },
        userId: { type: Number },
    }
    setup() {
        this.orm = useService("orm");
        console.log('orm :',this)
    }
    async likePost(userId,postId){
        console.log("HEEYY",userId,postId)
        await this.orm.silent.call("user.post", "update_liked_user", [[postId]],{
                user_id: userId,
            });
        this.env.bus.trigger('user_liked', {});
    }
    async commentPost(postId){
        console.log('comment post',postId)
        this.env.bus.trigger('post_comment', {'postId':postId});
    }
    formatDate(dateStr) {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return 'Today';
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else {
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        }
    }
}

UserPost.template = "odoo_share.UserPost";
