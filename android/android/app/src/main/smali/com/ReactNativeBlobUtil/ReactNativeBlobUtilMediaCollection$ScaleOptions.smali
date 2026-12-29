.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "ScaleOptions"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions$Companion;


# instance fields
.field private final compression:D

.field private final height:I

.field private final width:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions$Companion;

    .line 8
    .line 9
    return-void
.end method

.method private constructor <init>(IID)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->width:I

    .line 5
    .line 6
    iput p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->height:I

    .line 7
    .line 8
    iput-wide p3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->compression:D

    .line 9
    .line 10
    return-void
.end method

.method public synthetic constructor <init>(IIDLkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 11
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;-><init>(IID)V

    return-void
.end method

.method public static final of(IID)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;
    .locals 1

    .line 1
    sget-object v0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->Companion:Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1, p2, p3}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions$Companion;->of(IID)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final getActive()Z
    .locals 4

    .line 1
    iget v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->width:I

    .line 2
    .line 3
    if-gtz v0, :cond_0

    .line 4
    .line 5
    iget v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->height:I

    .line 6
    .line 7
    if-gtz v0, :cond_0

    .line 8
    .line 9
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->compression:D

    .line 10
    .line 11
    const-wide/16 v2, 0x0

    .line 12
    .line 13
    cmpl-double p0, v0, v2

    .line 14
    .line 15
    if-gez p0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return p0

    .line 19
    :cond_0
    const/4 p0, 0x1

    .line 20
    return p0
.end method

.method public final getCompression()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->compression:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getHeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->height:I

    .line 2
    .line 3
    return p0
.end method

.method public final getQuality()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->compression:D

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmpl-double p0, v0, v2

    .line 6
    .line 7
    if-gez p0, :cond_0

    .line 8
    .line 9
    const-wide v0, 0x3feccccccccccccdL    # 0.9

    .line 10
    .line 11
    .line 12
    .line 13
    .line 14
    :cond_0
    const-wide/high16 v2, 0x4059000000000000L    # 100.0

    .line 15
    .line 16
    mul-double/2addr v0, v2

    .line 17
    invoke-static {v0, v1}, Ljava/lang/Math;->round(D)J

    .line 18
    .line 19
    .line 20
    move-result-wide v0

    .line 21
    long-to-int p0, v0

    .line 22
    const/4 v0, 0x0

    .line 23
    const/16 v1, 0x64

    .line 24
    .line 25
    invoke-static {p0, v0, v1}, Lhw3;->c(III)I

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    return p0
.end method

.method public final getWidth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilMediaCollection$ScaleOptions;->width:I

    .line 2
    .line 3
    return p0
.end method
