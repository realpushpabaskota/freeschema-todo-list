declare module "mftsccs-browser" {
    export class BaseObserver {
        data: any;
        subscribers: any;
        notify(): void;
        dataChange(callback: any): any;
    }

    export class BaseWidget extends BaseObserver {
        element: HTMLElement | null;
        getElementById(identifier: string): HTMLElement | null;
    }

    export class StatefulWidget extends BaseWidget {
        childWidgets: any[];
        params: any;
        setTitle(title: string): void;
        getHtml(): string;
        mount(parent: HTMLElement): Promise<void>;
        mount_child(): void;
        render(): void;
        UpdateChildData(value: any, widget: StatefulWidget): void;
        before_render(): void;
        after_render(): void;
    }

    export class PatcherStructure {
        compositionId: number;
        patchObject: any;
    }

    export function init(boomURL: string, aiURL: string, oauthURL: string, baseNodeUrl: string): Promise<void>;
    export function updateAccessToken(token: string): void;
    export function MakeTheInstanceConceptLocal(name: string, value: string, isMain: boolean, userId: number, privacy: any): Promise<any>;
    export function CreateTheConnectionLocal(parent: number, child: number, root: number, order: number, type: string, userId: number): Promise<any>;
    export function UpdateComposition(patcher: PatcherStructure): Promise<any>;
    export function DeleteConceptById(id: number): Promise<any>;
    export function GetCompositionListListener(conceptName: string, userId: number, inpage: number, page: number, status: any): any;

    export const PRIVATE: any;
    export const PUBLIC: any;
    export const NORMAL: any;
    export const LocalSyncData: {
        SyncDataOnline(): Promise<void>;
    };
}
