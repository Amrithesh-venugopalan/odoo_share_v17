import datetime

from odoo import fields, models


class UserSubComment(models.Model):
    _name = "user.sub.comment"

    author_id = fields.Many2one('res.users', string="Author", default=lambda self: self.env.user, readonly=True)
    comment = fields.Text(string="Message")
    reply_to = fields.Many2one('res.users',string="Reply to")
    timestamp = fields.Datetime(string="Time Stamp", default=datetime.datetime.now())
