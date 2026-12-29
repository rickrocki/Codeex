.class public abstract Lnu1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lou0;

.field public static final b:Lou0;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lou0;

    .line 2
    .line 3
    const-string v1, "REMOVED_TASK"

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    invoke-direct {v0, v1, v2}, Lou0;-><init>(Ljava/lang/String;B)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lnu1;->a:Lou0;

    .line 10
    .line 11
    new-instance v0, Lou0;

    .line 12
    .line 13
    const-string v1, "CLOSED_EMPTY"

    .line 14
    .line 15
    invoke-direct {v0, v1, v2}, Lou0;-><init>(Ljava/lang/String;B)V

    .line 16
    .line 17
    .line 18
    sput-object v0, Lnu1;->b:Lou0;

    .line 19
    .line 20
    return-void
.end method

.method public static final a(Lcd1;)Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p0}, Lcd1;->a0()Lnc1;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-interface {p0}, Lnc1;->a()I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    sget-object v0, Lcom/margelo/nitro/camera/CameraOrientation;->Companion:Lqt;

    .line 13
    .line 14
    invoke-static {v0, p0}, Lox3;->a(Lqt;I)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method
