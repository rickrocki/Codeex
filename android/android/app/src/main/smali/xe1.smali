.class public final Lxe1;
.super Landroid/view/inputmethod/InputConnectionWrapper;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:Lb70;


# direct methods
.method public constructor <init>(Landroid/view/inputmethod/InputConnection;Lb70;)V
    .locals 0

    .line 1
    iput-object p2, p0, Lxe1;->a:Lb70;

    .line 2
    .line 3
    const/4 p2, 0x0

    .line 4
    invoke-direct {p0, p1, p2}, Landroid/view/inputmethod/InputConnectionWrapper;-><init>(Landroid/view/inputmethod/InputConnection;Z)V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final commitContent(Landroid/view/inputmethod/InputContentInfo;ILandroid/os/Bundle;)Z
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v2, 0x19

    .line 7
    .line 8
    if-lt v1, v2, :cond_0

    .line 9
    .line 10
    new-instance v0, Leo2;

    .line 11
    .line 12
    new-instance v1, Lze1;

    .line 13
    .line 14
    invoke-direct {v1, p1}, Lze1;-><init>(Ljava/lang/Object;)V

    .line 15
    .line 16
    .line 17
    const/16 v2, 0x11

    .line 18
    .line 19
    invoke-direct {v0, v1, v2}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object v1, p0, Lxe1;->a:Lb70;

    .line 23
    .line 24
    invoke-virtual {v1, v0, p2, p3}, Lb70;->d(Leo2;ILandroid/os/Bundle;)Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-eqz v0, :cond_1

    .line 29
    .line 30
    const/4 p0, 0x1

    .line 31
    return p0

    .line 32
    :cond_1
    invoke-super {p0, p1, p2, p3}, Landroid/view/inputmethod/InputConnectionWrapper;->commitContent(Landroid/view/inputmethod/InputContentInfo;ILandroid/os/Bundle;)Z

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    return p0
.end method
