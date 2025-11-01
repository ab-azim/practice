import { Router } from 'express';
import { BlogRouters } from '../module/blog/blog.route';
import { CategoryRoutes } from '../module/category/category.route';

const router = Router();

type IRouter = Array<{
    path: string;
    routes: Router;
}>

const moduleRouters: IRouter = [
    {
        path: '/category',
        routes: CategoryRoutes,
    },
    {
        path: '/blog',
        routes: BlogRouters,
    }
];

moduleRouters.forEach(route => {
    router.use(route.path, route.routes);
})

export default router;

