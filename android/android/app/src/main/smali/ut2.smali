.class public final Lut2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:B

.field public final b:B

.field public final c:B

.field public final d:I

.field public final e:B


# direct methods
.method public constructor <init>(IIIII)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-byte p1, p0, Lut2;->a:B

    .line 5
    .line 6
    iput-byte p2, p0, Lut2;->b:B

    .line 7
    .line 8
    iput-byte p3, p0, Lut2;->c:B

    .line 9
    .line 10
    iput p4, p0, Lut2;->d:I

    .line 11
    .line 12
    iput-byte p5, p0, Lut2;->e:B

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    if-eq p0, p1, :cond_1

    .line 2
    .line 3
    instance-of v0, p1, Lut2;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    check-cast p1, Lut2;

    .line 8
    .line 9
    iget-byte v0, p0, Lut2;->a:B

    .line 10
    .line 11
    iget-byte v1, p1, Lut2;->a:B

    .line 12
    .line 13
    if-ne v0, v1, :cond_0

    .line 14
    .line 15
    iget-byte v0, p0, Lut2;->b:B

    .line 16
    .line 17
    iget-byte v1, p1, Lut2;->b:B

    .line 18
    .line 19
    if-ne v0, v1, :cond_0

    .line 20
    .line 21
    iget-byte v0, p0, Lut2;->c:B

    .line 22
    .line 23
    iget-byte v1, p1, Lut2;->c:B

    .line 24
    .line 25
    if-ne v0, v1, :cond_0

    .line 26
    .line 27
    iget v0, p0, Lut2;->d:I

    .line 28
    .line 29
    iget v1, p1, Lut2;->d:I

    .line 30
    .line 31
    if-ne v0, v1, :cond_0

    .line 32
    .line 33
    iget-byte p0, p0, Lut2;->e:B

    .line 34
    .line 35
    iget-byte p1, p1, Lut2;->e:B

    .line 36
    .line 37
    if-eq p0, p1, :cond_1

    .line 38
    .line 39
    :cond_0
    const/4 p0, 0x0

    .line 40
    return p0

    .line 41
    :cond_1
    const/4 p0, 0x1

    .line 42
    return p0
.end method

.method public final hashCode()I
    .locals 3

    .line 1
    iget-byte v0, p0, Lut2;->a:B

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->hashCode(I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-byte v2, p0, Lut2;->b:B

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-byte v2, p0, Lut2;->c:B

    .line 17
    .line 18
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget v2, p0, Lut2;->d:I

    .line 23
    .line 24
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-byte p0, p0, Lut2;->e:B

    .line 29
    .line 30
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 5

    .line 1
    const-string v0, ", g="

    .line 2
    .line 3
    const-string v1, ", b="

    .line 4
    .line 5
    const-string v2, "Swizzle(r="

    .line 6
    .line 7
    iget-byte v3, p0, Lut2;->a:B

    .line 8
    .line 9
    iget-byte v4, p0, Lut2;->b:B

    .line 10
    .line 11
    invoke-static {v2, v0, v3, v4, v1}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    const-string v1, ", a="

    .line 16
    .line 17
    const-string v2, ", bpp="

    .line 18
    .line 19
    iget-byte v3, p0, Lut2;->c:B

    .line 20
    .line 21
    iget v4, p0, Lut2;->d:I

    .line 22
    .line 23
    invoke-static {v0, v3, v1, v4, v2}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 24
    .line 25
    .line 26
    const-string v1, ")"

    .line 27
    .line 28
    iget-byte p0, p0, Lut2;->e:B

    .line 29
    .line 30
    invoke-static {v0, p0, v1}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method
