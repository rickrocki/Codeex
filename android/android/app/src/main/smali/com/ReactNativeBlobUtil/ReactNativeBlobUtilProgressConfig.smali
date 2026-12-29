.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig$ReportType;
    }
.end annotation


# instance fields
.field private final count:I

.field private final enable:Z

.field private final interval:I

.field private lastTick:J

.field private tick:I

.field private final type:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig$ReportType;


# direct methods
.method public constructor <init>(ZIILcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig$ReportType;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-boolean p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->enable:Z

    .line 8
    .line 9
    iput p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->interval:I

    .line 10
    .line 11
    iput p3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->count:I

    .line 12
    .line 13
    iput-object p4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->type:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig$ReportType;

    .line 14
    .line 15
    return-void
.end method

.method private static synthetic getType$annotations()V
    .locals 0

    .line 1
    return-void
.end method


# virtual methods
.method public final shouldReport(F)Z
    .locals 7

    .line 1
    iget v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->count:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    if-lez v0, :cond_0

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    cmpl-float v3, p1, v3

    .line 9
    .line 10
    if-lez v3, :cond_0

    .line 11
    .line 12
    int-to-float v0, v0

    .line 13
    mul-float/2addr v0, p1

    .line 14
    float-to-double v3, v0

    .line 15
    invoke-static {v3, v4}, Ljava/lang/Math;->floor(D)D

    .line 16
    .line 17
    .line 18
    move-result-wide v3

    .line 19
    iget v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->tick:I

    .line 20
    .line 21
    int-to-double v5, v0

    .line 22
    cmpl-double v0, v3, v5

    .line 23
    .line 24
    if-gtz v0, :cond_0

    .line 25
    .line 26
    move v0, v1

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    move v0, v2

    .line 29
    :goto_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 30
    .line 31
    .line 32
    move-result-wide v3

    .line 33
    iget-wide v5, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->lastTick:J

    .line 34
    .line 35
    sub-long/2addr v3, v5

    .line 36
    iget v5, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->interval:I

    .line 37
    .line 38
    int-to-long v5, v5

    .line 39
    cmp-long v3, v3, v5

    .line 40
    .line 41
    if-lez v3, :cond_1

    .line 42
    .line 43
    iget-boolean v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->enable:Z

    .line 44
    .line 45
    if-eqz v3, :cond_1

    .line 46
    .line 47
    if-eqz v0, :cond_1

    .line 48
    .line 49
    move v1, v2

    .line 50
    :cond_1
    if-nez v1, :cond_2

    .line 51
    .line 52
    iget-boolean v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->enable:Z

    .line 53
    .line 54
    if-eqz v0, :cond_2

    .line 55
    .line 56
    const/high16 v0, 0x3f800000    # 1.0f

    .line 57
    .line 58
    cmpl-float p1, p1, v0

    .line 59
    .line 60
    if-ltz p1, :cond_2

    .line 61
    .line 62
    move v1, v2

    .line 63
    :cond_2
    if-eqz v1, :cond_3

    .line 64
    .line 65
    iget p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->tick:I

    .line 66
    .line 67
    add-int/2addr p1, v2

    .line 68
    iput p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->tick:I

    .line 69
    .line 70
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 71
    .line 72
    .line 73
    move-result-wide v2

    .line 74
    iput-wide v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilProgressConfig;->lastTick:J

    .line 75
    .line 76
    :cond_3
    return v1
.end method
