.class public final Lcom/dsh/mobile/ThemeRevealModule$startReveal$2;
.super Landroid/animation/AnimatorListenerAdapter;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/ThemeRevealModule;->startReveal(DLcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;

.field final synthetic this$0:Lcom/dsh/mobile/ThemeRevealModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/ThemeRevealModule;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/ThemeRevealModule$startReveal$2;->this$0:Lcom/dsh/mobile/ThemeRevealModule;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/dsh/mobile/ThemeRevealModule$startReveal$2;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    invoke-direct {p0}, Landroid/animation/AnimatorListenerAdapter;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onAnimationEnd(Landroid/animation/Animator;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/dsh/mobile/ThemeRevealModule$startReveal$2;->this$0:Lcom/dsh/mobile/ThemeRevealModule;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-static {p1, v0}, Lcom/dsh/mobile/ThemeRevealModule;->access$setPendingReveal$p(Lcom/dsh/mobile/ThemeRevealModule;Lcom/facebook/react/bridge/Promise;)V

    .line 8
    .line 9
    .line 10
    iget-object p1, p0, Lcom/dsh/mobile/ThemeRevealModule$startReveal$2;->this$0:Lcom/dsh/mobile/ThemeRevealModule;

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    invoke-static {p1, v0}, Lcom/dsh/mobile/ThemeRevealModule;->access$detach(Lcom/dsh/mobile/ThemeRevealModule;Z)V

    .line 14
    .line 15
    .line 16
    iget-object p0, p0, Lcom/dsh/mobile/ThemeRevealModule$startReveal$2;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 17
    .line 18
    sget-object p1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 19
    .line 20
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method
