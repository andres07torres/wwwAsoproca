import { startStimulusApp, registerControllers } from 'vite-plugin-symfony/stimulus/helpers';
import './controllers/csrf_protection_controller.js';

const app = startStimulusApp();
registerControllers(
    app,
    import.meta.glob(['./controllers/*_controller.js', '!./controllers/csrf_protection_controller.js'], {
        query: '?stimulus',
        eager: true,
    }),
);
// register any custom, 3rd party controllers here
// app.register('some_controller_name', SomeImportedController);
