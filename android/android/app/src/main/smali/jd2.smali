.class public final Ljd2;
.super Lld2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:[B

.field public final synthetic b:Lhq1;

.field public final synthetic c:I

.field public final synthetic d:I


# direct methods
.method public constructor <init>([BLhq1;II)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ljd2;->a:[B

    .line 5
    .line 6
    iput-object p2, p0, Ljd2;->b:Lhq1;

    .line 7
    .line 8
    iput p3, p0, Ljd2;->c:I

    .line 9
    .line 10
    iput p4, p0, Ljd2;->d:I

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final contentLength()J
    .locals 2

    .line 1
    iget p0, p0, Ljd2;->c:I

    .line 2
    .line 3
    int-to-long v0, p0

    .line 4
    return-wide v0
.end method

.method public final contentType()Lhq1;
    .locals 0

    .line 1
    iget-object p0, p0, Ljd2;->b:Lhq1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final writeTo(Lsl;)V
    .locals 2

    .line 1
    iget v0, p0, Ljd2;->d:I

    .line 2
    .line 3
    iget v1, p0, Ljd2;->c:I

    .line 4
    .line 5
    iget-object p0, p0, Ljd2;->a:[B

    .line 6
    .line 7
    invoke-interface {p1, p0, v0, v1}, Lsl;->write([BII)Lsl;

    .line 8
    .line 9
    .line 10
    return-void
.end method
