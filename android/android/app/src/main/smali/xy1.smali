.class public final Lxy1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/window/OnBackAnimationCallback;


# instance fields
.field public final synthetic a:Lvy1;

.field public final synthetic b:Lvy1;

.field public final synthetic c:Lwy1;

.field public final synthetic d:Lwy1;


# direct methods
.method public constructor <init>(Lvy1;Lvy1;Lwy1;Lwy1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lxy1;->a:Lvy1;

    .line 5
    .line 6
    iput-object p2, p0, Lxy1;->b:Lvy1;

    .line 7
    .line 8
    iput-object p3, p0, Lxy1;->c:Lwy1;

    .line 9
    .line 10
    iput-object p4, p0, Lxy1;->d:Lwy1;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final onBackCancelled()V
    .locals 0

    .line 1
    iget-object p0, p0, Lxy1;->d:Lwy1;

    .line 2
    .line 3
    invoke-virtual {p0}, Lwy1;->invoke()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final onBackInvoked()V
    .locals 0

    .line 1
    iget-object p0, p0, Lxy1;->c:Lwy1;

    .line 2
    .line 3
    invoke-virtual {p0}, Lwy1;->invoke()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final onBackProgressed(Landroid/window/BackEvent;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lkg;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lkg;-><init>(Landroid/window/BackEvent;)V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lxy1;->b:Lvy1;

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Lvy1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final onBackStarted(Landroid/window/BackEvent;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lkg;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lkg;-><init>(Landroid/window/BackEvent;)V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lxy1;->a:Lvy1;

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Lvy1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    return-void
.end method
