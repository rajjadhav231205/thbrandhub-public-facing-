"""Run at the repository root. Pass asset slugs or a category to render a subset."""
import importlib
import sys
import studio

categories = ['stays','travel','experiences','booking','community','work','media','interface']
assets = {slug:getattr(studio,slug.replace('-','_')) for slug in studio.FRAMING}
for category in categories:
    module=importlib.import_module(category)
    for name,fn in vars(module).items():
        if name.startswith('icon_'):
            assets[name[5:].replace('_','-')]=fn
if __name__=='__main__':
    for slug in sys.argv[1:] or assets:
        if slug in categories:
            for fn in assets.values():
                if fn.__module__==slug: fn()
        elif slug in assets: assets[slug]()
        else: raise ValueError(slug)
