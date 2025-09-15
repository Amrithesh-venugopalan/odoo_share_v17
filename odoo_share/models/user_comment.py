import datetime

from odoo import fields, models


class UserComment(models.Model):
    _name = "user.comment"

    author_id = fields.Many2one('res.users', string="Author", default=lambda self: self.env.user, readonly=True)
    comment = fields.Text(string="Message")
    timestamp = fields.Datetime(string="Time Stamp", default=datetime.datetime.now())
    sub_comment_ids = fields.Many2many('user.sub.comment')

