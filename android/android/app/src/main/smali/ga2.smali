.class public final synthetic Lga2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/content/DialogInterface$OnShowListener;


# instance fields
.field public final synthetic a:Lcom/facebook/react/uimanager/events/EventDispatcher;

.field public final synthetic b:Lcom/facebook/react/uimanager/ThemedReactContext;

.field public final synthetic c:Lcom/facebook/react/views/modal/ReactModalHostView;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/uimanager/events/EventDispatcher;Lcom/facebook/react/uimanager/ThemedReactContext;Lcom/facebook/react/views/modal/ReactModalHostView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lga2;->a:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 5
    .line 6
    iput-object p2, p0, Lga2;->b:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 7
    .line 8
    iput-object p3, p0, Lga2;->c:Lcom/facebook/react/views/modal/ReactModalHostView;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final onShow(Landroid/content/DialogInterface;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lga2;->b:Lcom/facebook/react/uimanager/ThemedReactContext;

    .line 2
    .line 3
    iget-object v1, p0, Lga2;->c:Lcom/facebook/react/views/modal/ReactModalHostView;

    .line 4
    .line 5
    iget-object p0, p0, Lga2;->a:Lcom/facebook/react/uimanager/events/EventDispatcher;

    .line 6
    .line 7
    invoke-static {p0, v0, v1, p1}, Lcom/facebook/react/views/modal/ReactModalHostManager;->a(Lcom/facebook/react/uimanager/events/EventDispatcher;Lcom/facebook/react/uimanager/ThemedReactContext;Lcom/facebook/react/views/modal/ReactModalHostView;Landroid/content/DialogInterface;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
