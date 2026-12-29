.class public final Llc1;
.super Lq21;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Z

.field public final b:Lar0;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lq21;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Llc1;->a:Z

    .line 6
    .line 7
    sget-object v0, Lar0;->Z:Lar0;

    .line 8
    .line 9
    iput-object v0, p0, Llc1;->b:Lar0;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final a()Lar0;
    .locals 0

    .line 1
    iget-object p0, p0, Llc1;->b:Lar0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    const-string v0, ")"

    .line 2
    .line 3
    iget-boolean p0, p0, Llc1;->a:Z

    .line 4
    .line 5
    if-eqz p0, :cond_1

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    if-eq p0, v1, :cond_0

    .line 9
    .line 10
    const-string v1, "UNDEFINED("

    .line 11
    .line 12
    invoke-static {v1, p0, v0}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    const-string p0, "JPEG_R"

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_1
    const-string p0, "JPEG"

    .line 21
    .line 22
    :goto_0
    const-string v1, "ImageFormatFeature(imageCaptureOutputFormat="

    .line 23
    .line 24
    invoke-static {v1, p0, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0
.end method
