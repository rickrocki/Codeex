.class public final Lmb3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lyz3;


# direct methods
.method public constructor <init>(Landroid/view/Window;Landroid/view/View;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lnu0;

    .line 5
    .line 6
    invoke-direct {v0, p2}, Lnu0;-><init>(Landroid/view/View;)V

    .line 7
    .line 8
    .line 9
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 10
    .line 11
    const/16 v1, 0x23

    .line 12
    .line 13
    if-lt p2, v1, :cond_0

    .line 14
    .line 15
    new-instance p2, Llb3;

    .line 16
    .line 17
    invoke-direct {p2, p1, v0}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 18
    .line 19
    .line 20
    iput-object p2, p0, Lmb3;->a:Lyz3;

    .line 21
    .line 22
    return-void

    .line 23
    :cond_0
    const/16 v1, 0x1e

    .line 24
    .line 25
    if-lt p2, v1, :cond_1

    .line 26
    .line 27
    new-instance p2, Lkb3;

    .line 28
    .line 29
    invoke-direct {p2, p1, v0}, Lkb3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 30
    .line 31
    .line 32
    iput-object p2, p0, Lmb3;->a:Lyz3;

    .line 33
    .line 34
    return-void

    .line 35
    :cond_1
    const/16 v1, 0x1a

    .line 36
    .line 37
    if-lt p2, v1, :cond_2

    .line 38
    .line 39
    new-instance p2, Ljb3;

    .line 40
    .line 41
    invoke-direct {p2, p1, v0}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 42
    .line 43
    .line 44
    iput-object p2, p0, Lmb3;->a:Lyz3;

    .line 45
    .line 46
    return-void

    .line 47
    :cond_2
    new-instance p2, Lib3;

    .line 48
    .line 49
    invoke-direct {p2, p1, v0}, Lib3;-><init>(Landroid/view/Window;Lnu0;)V

    .line 50
    .line 51
    .line 52
    iput-object p2, p0, Lmb3;->a:Lyz3;

    .line 53
    .line 54
    return-void
.end method
