.class public final Lhq2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lm33;
.implements Lrc1;
.implements Luw2;


# static fields
.field public static final X:Lce;


# instance fields
.field public final W:Li02;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lce;

    .line 2
    .line 3
    const-string v1, "camerax.core.streamSharing.captureTypes"

    .line 4
    .line 5
    const-class v2, Ljava/util/List;

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    invoke-direct {v0, v1, v2, v3}, Lce;-><init>(Ljava/lang/String;Ljava/lang/Class;Landroid/hardware/camera2/CaptureRequest$Key;)V

    .line 9
    .line 10
    .line 11
    sput-object v0, Lhq2;->X:Lce;

    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Li02;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lhq2;->W:Li02;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final o()Lb50;
    .locals 0

    .line 1
    iget-object p0, p0, Lhq2;->W:Li02;

    .line 2
    .line 3
    return-object p0
.end method
