.class public abstract Lwx0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lux0;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lux0;

    .line 2
    .line 3
    invoke-direct {v0}, Lux0;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lwx0;->a:Lux0;

    .line 7
    .line 8
    return-void
.end method

.method public static a(Ln5;)Lyy;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lvx0;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lvx0;-><init>(Ln5;)V

    .line 7
    .line 8
    .line 9
    new-instance v1, Lyy;

    .line 10
    .line 11
    iget-object p0, p0, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/hardware/camera2/CaptureResult;->getFrameNumber()J

    .line 14
    .line 15
    .line 16
    sget-object p0, Lwx0;->a:Lux0;

    .line 17
    .line 18
    invoke-direct {v1, p0, v0}, Lyy;-><init>(Ltd2;Lsx0;)V

    .line 19
    .line 20
    .line 21
    return-object v1
.end method
