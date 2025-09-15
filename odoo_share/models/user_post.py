import datetime

from odoo import fields, models


class UserPost(models.Model):
    _name = "user.post"

    name = fields.Char(string="Post Title")
    author_id = fields.Many2one('res.users', string="Author", default=lambda self: self.env.user, readonly=True)
    timestamp = fields.Datetime(string="Time Stamp", default=datetime.datetime.now())
    image = fields.Image(string="Image")
    liked_user_ids = fields.Many2many("res.users")
    comment_ids = fields.Many2many("user.comment")

    def update_liked_user(self,user_id):
        if user_id in self.liked_user_ids.ids:
            self.update({
                'liked_user_ids': [(fields.Command.unlink(user_id))]
            })
        else:
            self.update({
                'liked_user_ids': [(fields.Command.link(user_id))]
            })
        print(self.liked_user_ids)