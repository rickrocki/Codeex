.class public final synthetic Lq53;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Ljava/lang/String;)Lq62;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    new-instance v0, Lr53;

    .line 5
    .line 6
    invoke-static {p0}, Lh20;->a(Ljava/lang/String;)Landroid/media/MediaCodecInfo;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-direct {v0, v1, p0}, Lr53;-><init>(Landroid/media/MediaCodecInfo;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    new-instance p0, Lq62;

    .line 14
    .line 15
    invoke-direct {p0, v0}, Lq62;-><init>(Lr53;)V
    :try_end_0
    .catch Ldg1; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    .line 17
    .line 18
    return-object p0

    .line 19
    :catch_0
    move-exception p0

    .line 20
    const-string v0, "VideoEncoderInfoImpl"

    .line 21
    .line 22
    const-string v1, "Unable to find a VideoEncoderInfoImpl"

    .line 23
    .line 24
    invoke-static {v0, v1, p0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 25
    .line 26
    .line 27
    const/4 p0, 0x0

    .line 28
    return-object p0
.end method
