import St from 'gi://St';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

export default class MyExtension extends Extension {
    enable() {
        this._active = false; // Track the state
        
        this._timeoutId = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 100, () => {
            this._buildIndicator();
            return GLib.SOURCE_REMOVE;
        });
    }

    _buildIndicator() {
        this._indicator = new PanelMenu.Button(0.0, this.metadata.name, false);

        // Define our two icons
        this._iconA = 'face-smile-symbolic';
        this._iconB = 'starred-symbolic';

        // Create the initial Icon object
        this._iconWidget = new St.Icon({
            gicon: new Gio.ThemedIcon({ name: this._iconA }),
            style_class: 'system-status-icon'
        });

        this._indicator.add_child(this._iconWidget);

        // The Click Action
        this._indicator.connect('button-press-event', () => {
            this._toggleIcon();
        });

        Main.panel.addToStatusArea(this.uuid, this._indicator);
    }

    _toggleIcon() {
        this._active = !this._active;
        
        // Choose the new icon name based on state
        let newIconName = this._active ? this._iconB : this._iconA;
        
        // Update the existing widget's gicon property
        this._iconWidget.gicon = new Gio.ThemedIcon({ name: newIconName });
        
        console.log(`Icon changed to: ${newIconName}`);
    }

    disable() {
        if (this._timeoutId) {
            GLib.Source.remove(this._timeoutId);
            this._timeoutId = null;
        }
        if (this._indicator) {
            this._indicator.destroy();
            this._indicator = null;
        }
    }
}
