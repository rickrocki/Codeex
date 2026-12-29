.class public final Lio/ratex/PathCommand$LineTo;
.super Lio/ratex/PathCommand;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/PathCommand;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "LineTo"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lio/ratex/PathCommand$LineTo$$serializer;,
        Lio/ratex/PathCommand$LineTo$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lio/ratex/PathCommand$LineTo$Companion;


# instance fields
.field private final x:D

.field private final y:D


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lio/ratex/PathCommand$LineTo$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lio/ratex/PathCommand$LineTo$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lio/ratex/PathCommand$LineTo;->Companion:Lio/ratex/PathCommand$LineTo$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(DD)V
    .locals 1

    const/4 v0, 0x0

    .line 25
    invoke-direct {p0, v0}, Lio/ratex/PathCommand;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    iput-wide p1, p0, Lio/ratex/PathCommand$LineTo;->x:D

    iput-wide p3, p0, Lio/ratex/PathCommand$LineTo;->y:D

    return-void
.end method

.method public synthetic constructor <init>(IDDLek2;)V
    .locals 2

    .line 1
    and-int/lit8 v0, p1, 0x3

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    if-ne v1, v0, :cond_0

    .line 5
    .line 6
    invoke-direct {p0, p1, p6}, Lio/ratex/PathCommand;-><init>(ILek2;)V

    .line 7
    .line 8
    .line 9
    iput-wide p2, p0, Lio/ratex/PathCommand$LineTo;->x:D

    .line 10
    .line 11
    iput-wide p4, p0, Lio/ratex/PathCommand$LineTo;->y:D

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    sget-object p0, Lio/ratex/PathCommand$LineTo$$serializer;->INSTANCE:Lio/ratex/PathCommand$LineTo$$serializer;

    .line 15
    .line 16
    invoke-virtual {p0}, Lio/ratex/PathCommand$LineTo$$serializer;->getDescriptor()Lak2;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-static {p1, v1, p0}, Lhv3;->c(IILak2;)V

    .line 21
    .line 22
    .line 23
    const/4 p0, 0x0

    .line 24
    throw p0
.end method

.method public static synthetic copy$default(Lio/ratex/PathCommand$LineTo;DDILjava/lang/Object;)Lio/ratex/PathCommand$LineTo;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lio/ratex/PathCommand$LineTo;->x:D

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p5, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget-wide p3, p0, Lio/ratex/PathCommand$LineTo;->y:D

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2, p3, p4}, Lio/ratex/PathCommand$LineTo;->copy(DD)Lio/ratex/PathCommand$LineTo;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public static final synthetic write$Self$ratex_android_release(Lio/ratex/PathCommand$LineTo;Lr40;Lak2;)V
    .locals 2

    .line 1
    invoke-static {p0, p1, p2}, Lio/ratex/PathCommand;->write$Self(Lio/ratex/PathCommand;Lr40;Lak2;)V

    .line 2
    .line 3
    .line 4
    iget-wide v0, p0, Lio/ratex/PathCommand$LineTo;->x:D

    .line 5
    .line 6
    invoke-interface {p1}, Lr40;->b()V

    .line 7
    .line 8
    .line 9
    invoke-interface {p1}, Lr40;->b()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$LineTo;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$LineTo;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(DD)Lio/ratex/PathCommand$LineTo;
    .locals 0

    .line 1
    new-instance p0, Lio/ratex/PathCommand$LineTo;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3, p4}, Lio/ratex/PathCommand$LineTo;-><init>(DD)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lio/ratex/PathCommand$LineTo;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lio/ratex/PathCommand$LineTo;

    .line 12
    .line 13
    iget-wide v3, p0, Lio/ratex/PathCommand$LineTo;->x:D

    .line 14
    .line 15
    iget-wide v5, p1, Lio/ratex/PathCommand$LineTo;->x:D

    .line 16
    .line 17
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-wide v3, p0, Lio/ratex/PathCommand$LineTo;->y:D

    .line 25
    .line 26
    iget-wide p0, p1, Lio/ratex/PathCommand$LineTo;->y:D

    .line 27
    .line 28
    invoke-static {v3, v4, p0, p1}, Ljava/lang/Double;->compare(DD)I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    if-eqz p0, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    return v0
.end method

.method public final getX()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$LineTo;->x:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getY()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$LineTo;->y:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$LineTo;->x:D

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Double;->hashCode(D)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget-wide v1, p0, Lio/ratex/PathCommand$LineTo;->y:D

    .line 10
    .line 11
    invoke-static {v1, v2}, Ljava/lang/Double;->hashCode(D)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    add-int/2addr p0, v0

    .line 16
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-wide v0, p0, Lio/ratex/PathCommand$LineTo;->x:D

    .line 2
    .line 3
    iget-wide v2, p0, Lio/ratex/PathCommand$LineTo;->y:D

    .line 4
    .line 5
    const-string p0, "LineTo(x="

    .line 6
    .line 7
    const-string v4, ", y="

    .line 8
    .line 9
    invoke-static {v0, v1, p0, v4}, Lo50;->r(DLjava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    const-string v0, ")"

    .line 17
    .line 18
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0
.end method
