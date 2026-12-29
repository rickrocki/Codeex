.class public final Lxv0;
.super Lq21;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final d:Landroid/util/Range;


# instance fields
.field public final a:B

.field public final b:B

.field public final c:Lar0;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Landroid/util/Range;

    .line 2
    .line 3
    const/16 v1, 0x1e

    .line 4
    .line 5
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-direct {v0, v1, v1}, Landroid/util/Range;-><init>(Ljava/lang/Comparable;Ljava/lang/Comparable;)V

    .line 10
    .line 11
    .line 12
    sput-object v0, Lxv0;->d:Landroid/util/Range;

    .line 13
    .line 14
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lq21;-><init>()V

    .line 2
    .line 3
    .line 4
    const/16 v0, 0x3c

    .line 5
    .line 6
    iput-byte v0, p0, Lxv0;->a:B

    .line 7
    .line 8
    iput-byte v0, p0, Lxv0;->b:B

    .line 9
    .line 10
    sget-object v0, Lar0;->X:Lar0;

    .line 11
    .line 12
    iput-object v0, p0, Lxv0;->c:Lar0;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final a()Lar0;
    .locals 0

    .line 1
    iget-object p0, p0, Lxv0;->c:Lar0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 4

    .line 1
    const-string v0, ", maxFps="

    .line 2
    .line 3
    const-string v1, ")"

    .line 4
    .line 5
    const-string v2, "FpsRangeFeature(minFps="

    .line 6
    .line 7
    iget-byte v3, p0, Lxv0;->a:B

    .line 8
    .line 9
    iget-byte p0, p0, Lxv0;->b:B

    .line 10
    .line 11
    invoke-static {v2, v0, v3, p0, v1}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method
