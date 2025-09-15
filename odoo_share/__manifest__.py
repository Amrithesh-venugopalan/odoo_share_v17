# -*- coding: utf-8 -*-

{
    'name': "Odoo Share",
    'version': '17.0.1.0.0',
    'depends': ['base','web','contacts'],
    'sequence': -100,
    'author': "",
    'description': """
    Odoo Share
    """,
    'data': [
        'security/ir.model.access.csv',
        'views/user_comment_views.xml',
        'views/user_post_views.xml',
        'views/menu_views.xml',
    ],
    'assets': {
        'web.assets_backend': [
            'odoo_share/static/src/**/*',
        ],
    },
    'installable': True,
    'auto_install': False,
}
