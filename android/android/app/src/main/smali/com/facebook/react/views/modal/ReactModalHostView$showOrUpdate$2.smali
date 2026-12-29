.class public final Lcom/facebook/react/views/modal/ReactModalHostView$showOrUpdate$2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/content/DialogInterface$OnKeyListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/views/modal/ReactModalHostView;->showOrUpdate()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $handleCloseAction:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field final synthetic this$0:Lcom/facebook/react/views/modal/ReactModalHostView;


# direct methods
.method public constructor <init>(Lsy0;Lcom/facebook/react/views/modal/ReactModalHostView;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            "Lcom/facebook/react/views/modal/ReactModalHostView;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/facebook/react/views/modal/ReactModalHostView$showOrUpdate$2;->$handleCloseAction:Lsy0;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/views/modal/ReactModalHostView$showOrUpdate$2;->this$0:Lcom/facebook/react/views/modal/ReactModalHostView;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onKey(Landroid/content/DialogInterface;ILandroid/view/KeyEvent;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Landroid/view/KeyEvent;->getAction()I

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    const/4 v0, 0x1

    .line 12
    if-ne p1, v0, :cond_1

    .line 13
    .line 14
    const/4 p1, 0x4

    .line 15
    if-eq p2, p1, :cond_0

    .line 16
    .line 17
    const/16 p1, 0x6f

    .line 18
    .line 19
    if-eq p2, p1, :cond_0

    .line 20
    .line 21
    iget-object p0, p0, Lcom/facebook/react/views/modal/ReactModalHostView$showOrUpdate$2;->this$0:Lcom/facebook/react/views/modal/ReactModalHostView;

    .line 22
    .line 23
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    check-cast p0, Lcom/facebook/react/bridge/ReactContext;

    .line 31
    .line 32
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    if-eqz p0, :cond_1

    .line 37
    .line 38
    invoke-virtual {p0, p2, p3}, Landroid/app/Activity;->onKeyUp(ILandroid/view/KeyEvent;)Z

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    return p0

    .line 43
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/views/modal/ReactModalHostView$showOrUpdate$2;->$handleCloseAction:Lsy0;

    .line 44
    .line 45
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    return v0

    .line 49
    :cond_1
    const/4 p0, 0x0

    .line 50
    return p0
.end method
