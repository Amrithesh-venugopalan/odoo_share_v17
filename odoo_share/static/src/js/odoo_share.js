/**@odoo-module **/
import { registry } from "@web/core/registry";
import { Component, useState, onMounted } from "@odoo/owl";
import { useService,useBus } from "@web/core/utils/hooks";
import { UserPost } from "./user_post"
import { UserComment } from "./user_comment"

class OdooShare extends Component {
    static components = { UserPost,UserComment}
    setup() {
        this.userService = useService("user");
        this.state = useState({
            posts: [],
            userId : this.userService.userId,
            comments : [],
        });
        this.orm = useService("orm");
        useBus(this.env.bus, 'user_liked', () => {
            this.fetchPost();
        });
        useBus(this.env.bus, 'post_comment', (ev) => this.updateComment(ev.detail.postId));
        onMounted(() => this.initiateServices());
    }
    async initiateServices() {
        await this.fetchPost();
    }
    async updateComment(postId){
        const allComments = await this.orm.searchRead("user.comment", [['id','=',postId]], ['id','comment', 'author_id',
        'timestamp']);
        console.log('aaa :',this.state)
        this.state.comments = allComments;
    }
    async fetchPost() {
        const allPosts = await this.orm.searchRead("user.post", [], ['id','name', 'author_id', 'timestamp', 'image',
        'liked_user_ids']);
        console.log('aaa :',this.state)
        this.state.posts = allPosts;
    }
}

OdooShare.template = "odoo_share.OdooShare";
const actionRegistry = registry.category("actions");
actionRegistry.add("odoo_share_tag", OdooShare);
