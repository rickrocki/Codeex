.class public final Landroidx/camera/camera2/compat/quirk/TorchIsClosedAfterImageCapturingQuirk;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lb82;


# static fields
.field public static final a:Ljava/util/List;


# direct methods
.method static constructor <clinit>()V
    .locals 9

    .line 1
    const-string v7, "redmi 6 pro"

    .line 2
    .line 3
    const-string v8, "redmi note 6 pro"

    .line 4
    .line 5
    const-string v0, "mi a1"

    .line 6
    .line 7
    const-string v1, "mi a2"

    .line 8
    .line 9
    const-string v2, "mi a2 lite"

    .line 10
    .line 11
    const-string v3, "redmi 4x"

    .line 12
    .line 13
    const-string v4, "redmi 5a"

    .line 14
    .line 15
    const-string v5, "redmi note 5"

    .line 16
    .line 17
    const-string v6, "redmi note 5 pro"

    .line 18
    .line 19
    filled-new-array/range {v0 .. v8}, [Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-static {v0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    sput-object v0, Landroidx/camera/camera2/compat/quirk/TorchIsClosedAfterImageCapturingQuirk;->a:Ljava/util/List;

    .line 28
    .line 29
    return-void
.end method
