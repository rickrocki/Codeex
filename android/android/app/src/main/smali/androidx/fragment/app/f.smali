.class public abstract Landroidx/fragment/app/f;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Landroidx/fragment/app/e0;


# direct methods
.method public constructor <init>(Landroidx/fragment/app/e0;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final a()Z
    .locals 5

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 2
    .line 3
    iget-object v0, p0, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 4
    .line 5
    iget-object v0, v0, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    const/4 v2, 0x2

    .line 9
    if-eqz v0, :cond_3

    .line 10
    .line 11
    invoke-virtual {v0}, Landroid/view/View;->getAlpha()F

    .line 12
    .line 13
    .line 14
    move-result v3

    .line 15
    const/4 v4, 0x0

    .line 16
    cmpg-float v3, v3, v4

    .line 17
    .line 18
    const/4 v4, 0x4

    .line 19
    if-nez v3, :cond_0

    .line 20
    .line 21
    invoke-virtual {v0}, Landroid/view/View;->getVisibility()I

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    if-eqz v3, :cond_4

    .line 26
    .line 27
    :cond_0
    invoke-virtual {v0}, Landroid/view/View;->getVisibility()I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-eqz v0, :cond_2

    .line 32
    .line 33
    if-eq v0, v4, :cond_4

    .line 34
    .line 35
    const/16 v3, 0x8

    .line 36
    .line 37
    if-ne v0, v3, :cond_1

    .line 38
    .line 39
    const/4 v4, 0x3

    .line 40
    goto :goto_0

    .line 41
    :cond_1
    const-string p0, "Unknown visibility "

    .line 42
    .line 43
    invoke-static {v0, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return v1

    .line 51
    :cond_2
    move v4, v2

    .line 52
    goto :goto_0

    .line 53
    :cond_3
    move v4, v1

    .line 54
    :cond_4
    :goto_0
    iget p0, p0, Landroidx/fragment/app/e0;->a:I

    .line 55
    .line 56
    if-eq v4, p0, :cond_6

    .line 57
    .line 58
    if-eq v4, v2, :cond_5

    .line 59
    .line 60
    if-ne p0, v2, :cond_6

    .line 61
    .line 62
    :cond_5
    return v1

    .line 63
    :cond_6
    const/4 p0, 0x1

    .line 64
    return p0
.end method
