.class public final Lcom/facebook/react/common/ShakeDetectorKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final MIN_TIME_BETWEEN_SAMPLES_NS:J

.field private static final REQUIRED_FORCE:F = 13.042845f

.field private static final SHAKING_WINDOW_NS:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    const-wide/32 v0, 0x1312d00

    .line 2
    .line 3
    .line 4
    sput-wide v0, Lcom/facebook/react/common/ShakeDetectorKt;->MIN_TIME_BETWEEN_SAMPLES_NS:J

    .line 5
    .line 6
    const v0, 0x4f32d05e    # 3.0E9f

    .line 7
    .line 8
    .line 9
    sput v0, Lcom/facebook/react/common/ShakeDetectorKt;->SHAKING_WINDOW_NS:F

    .line 10
    .line 11
    return-void
.end method

.method public static final synthetic access$getMIN_TIME_BETWEEN_SAMPLES_NS$p()J
    .locals 2

    .line 1
    sget-wide v0, Lcom/facebook/react/common/ShakeDetectorKt;->MIN_TIME_BETWEEN_SAMPLES_NS:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public static final synthetic access$getSHAKING_WINDOW_NS$p()F
    .locals 1

    .line 1
    sget v0, Lcom/facebook/react/common/ShakeDetectorKt;->SHAKING_WINDOW_NS:F

    .line 2
    .line 3
    return v0
.end method
