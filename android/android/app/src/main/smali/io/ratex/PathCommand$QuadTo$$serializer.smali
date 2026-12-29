.class public final Lio/ratex/PathCommand$QuadTo$$serializer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lj01;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/PathCommand$QuadTo;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "$serializer"
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Lj01;"
    }
.end annotation


# static fields
.field public static final INSTANCE:Lio/ratex/PathCommand$QuadTo$$serializer;

.field private static final synthetic descriptor:Lf32;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lio/ratex/PathCommand$QuadTo$$serializer;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/PathCommand$QuadTo$$serializer;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/PathCommand$QuadTo$$serializer;->INSTANCE:Lio/ratex/PathCommand$QuadTo$$serializer;

    .line 7
    .line 8
    new-instance v1, Lf32;

    .line 9
    .line 10
    const-string v2, "QuadTo"

    .line 11
    .line 12
    const/4 v3, 0x4

    .line 13
    invoke-direct {v1, v2, v0, v3}, Lf32;-><init>(Ljava/lang/String;Lj01;I)V

    .line 14
    .line 15
    .line 16
    const-string v0, "x1"

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 20
    .line 21
    .line 22
    const-string v0, "y1"

    .line 23
    .line 24
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 25
    .line 26
    .line 27
    const-string v0, "x"

    .line 28
    .line 29
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 30
    .line 31
    .line 32
    const-string v0, "y"

    .line 33
    .line 34
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 35
    .line 36
    .line 37
    sput-object v1, Lio/ratex/PathCommand$QuadTo$$serializer;->descriptor:Lf32;

    .line 38
    .line 39
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public childSerializers()[Lrj1;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()[",
            "Lrj1;"
        }
    .end annotation

    .line 1
    const/4 p0, 0x4

    .line 2
    new-array p0, p0, [Lrj1;

    .line 3
    .line 4
    sget-object v0, Leh0;->a:Leh0;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    aput-object v0, p0, v1

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    aput-object v0, p0, v1

    .line 11
    .line 12
    const/4 v1, 0x2

    .line 13
    aput-object v0, p0, v1

    .line 14
    .line 15
    const/4 v1, 0x3

    .line 16
    aput-object v0, p0, v1

    .line 17
    .line 18
    return-object p0
.end method

.method public deserialize(Leb0;)Lio/ratex/PathCommand$QuadTo;
    .locals 17

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p0 .. p0}, Lio/ratex/PathCommand$QuadTo$$serializer;->getDescriptor()Lak2;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    move-object/from16 v1, p1

    .line 9
    .line 10
    invoke-interface {v1, v0}, Leb0;->r(Lak2;)Lq40;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    const/4 v2, 0x1

    .line 15
    const/4 v3, 0x0

    .line 16
    const-wide/16 v4, 0x0

    .line 17
    .line 18
    move v7, v3

    .line 19
    move-wide v8, v4

    .line 20
    move-wide v10, v8

    .line 21
    move-wide v12, v10

    .line 22
    move-wide v14, v12

    .line 23
    move v4, v2

    .line 24
    :goto_0
    if-eqz v4, :cond_5

    .line 25
    .line 26
    invoke-interface {v1, v0}, Lq40;->e(Lak2;)I

    .line 27
    .line 28
    .line 29
    move-result v5

    .line 30
    const/4 v6, -0x1

    .line 31
    if-eq v5, v6, :cond_4

    .line 32
    .line 33
    if-eqz v5, :cond_3

    .line 34
    .line 35
    if-eq v5, v2, :cond_2

    .line 36
    .line 37
    const/4 v6, 0x2

    .line 38
    if-eq v5, v6, :cond_1

    .line 39
    .line 40
    const/4 v6, 0x3

    .line 41
    if-ne v5, v6, :cond_0

    .line 42
    .line 43
    invoke-interface {v1, v0, v6}, Lq40;->x(Lak2;I)D

    .line 44
    .line 45
    .line 46
    move-result-wide v14

    .line 47
    or-int/lit8 v7, v7, 0x8

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_0
    new-instance v0, Lni1;

    .line 51
    .line 52
    invoke-direct {v0, v5}, Lni1;-><init>(I)V

    .line 53
    .line 54
    .line 55
    throw v0

    .line 56
    :cond_1
    invoke-interface {v1, v0, v6}, Lq40;->x(Lak2;I)D

    .line 57
    .line 58
    .line 59
    move-result-wide v12

    .line 60
    or-int/lit8 v7, v7, 0x4

    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_2
    invoke-interface {v1, v0, v2}, Lq40;->x(Lak2;I)D

    .line 64
    .line 65
    .line 66
    move-result-wide v10

    .line 67
    or-int/lit8 v7, v7, 0x2

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_3
    invoke-interface {v1, v0, v3}, Lq40;->x(Lak2;I)D

    .line 71
    .line 72
    .line 73
    move-result-wide v8

    .line 74
    or-int/lit8 v7, v7, 0x1

    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_4
    move v4, v3

    .line 78
    goto :goto_0

    .line 79
    :cond_5
    invoke-interface {v1, v0}, Lq40;->l(Lak2;)V

    .line 80
    .line 81
    .line 82
    new-instance v6, Lio/ratex/PathCommand$QuadTo;

    .line 83
    .line 84
    const/16 v16, 0x0

    .line 85
    .line 86
    invoke-direct/range {v6 .. v16}, Lio/ratex/PathCommand$QuadTo;-><init>(IDDDDLek2;)V

    .line 87
    .line 88
    .line 89
    return-object v6
.end method

.method public bridge synthetic deserialize(Leb0;)Ljava/lang/Object;
    .locals 0

    .line 90
    invoke-virtual {p0, p1}, Lio/ratex/PathCommand$QuadTo$$serializer;->deserialize(Leb0;)Lio/ratex/PathCommand$QuadTo;

    move-result-object p0

    return-object p0
.end method

.method public getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, Lio/ratex/PathCommand$QuadTo$$serializer;->descriptor:Lf32;

    .line 2
    .line 3
    return-object p0
.end method

.method public serialize(Lil0;Lio/ratex/PathCommand$QuadTo;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lio/ratex/PathCommand$QuadTo$$serializer;->getDescriptor()Lak2;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-interface {p1}, Lil0;->a()Lr40;

    .line 12
    .line 13
    .line 14
    const/4 p1, 0x0

    .line 15
    invoke-static {p2, p1, p0}, Lio/ratex/PathCommand$QuadTo;->write$Self$ratex_android_release(Lio/ratex/PathCommand$QuadTo;Lr40;Lak2;)V

    .line 16
    .line 17
    .line 18
    throw p1
.end method

.method public bridge synthetic serialize(Lil0;Ljava/lang/Object;)V
    .locals 0

    .line 19
    check-cast p2, Lio/ratex/PathCommand$QuadTo;

    invoke-virtual {p0, p1, p2}, Lio/ratex/PathCommand$QuadTo$$serializer;->serialize(Lil0;Lio/ratex/PathCommand$QuadTo;)V

    return-void
.end method

.method public typeParametersSerializers()[Lrj1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()[",
            "Lrj1;"
        }
    .end annotation

    .line 1
    sget-object p0, Ldi3;->a:[Lrj1;

    .line 2
    .line 3
    return-object p0
.end method
