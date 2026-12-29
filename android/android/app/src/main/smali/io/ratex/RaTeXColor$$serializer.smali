.class public final Lio/ratex/RaTeXColor$$serializer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lj01;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lio/ratex/RaTeXColor;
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
.field public static final INSTANCE:Lio/ratex/RaTeXColor$$serializer;

.field private static final synthetic descriptor:Lf32;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lio/ratex/RaTeXColor$$serializer;

    .line 2
    .line 3
    invoke-direct {v0}, Lio/ratex/RaTeXColor$$serializer;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lio/ratex/RaTeXColor$$serializer;->INSTANCE:Lio/ratex/RaTeXColor$$serializer;

    .line 7
    .line 8
    new-instance v1, Lf32;

    .line 9
    .line 10
    const-string v2, "io.ratex.RaTeXColor"

    .line 11
    .line 12
    const/4 v3, 0x4

    .line 13
    invoke-direct {v1, v2, v0, v3}, Lf32;-><init>(Ljava/lang/String;Lj01;I)V

    .line 14
    .line 15
    .line 16
    const-string v0, "r"

    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 20
    .line 21
    .line 22
    const-string v0, "g"

    .line 23
    .line 24
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 25
    .line 26
    .line 27
    const-string v0, "b"

    .line 28
    .line 29
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 30
    .line 31
    .line 32
    const-string v0, "a"

    .line 33
    .line 34
    invoke-virtual {v1, v0, v2}, Lf32;->k(Ljava/lang/String;Z)V

    .line 35
    .line 36
    .line 37
    sput-object v1, Lio/ratex/RaTeXColor$$serializer;->descriptor:Lf32;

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
    sget-object v0, Lgt0;->a:Lgt0;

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

.method public deserialize(Leb0;)Lio/ratex/RaTeXColor;
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lio/ratex/RaTeXColor$$serializer;->getDescriptor()Lak2;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-interface {p1, p0}, Leb0;->r(Lak2;)Lq40;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    const/4 v0, 0x1

    .line 13
    const/4 v1, 0x0

    .line 14
    const/4 v2, 0x0

    .line 15
    move v4, v1

    .line 16
    move v5, v2

    .line 17
    move v6, v5

    .line 18
    move v7, v6

    .line 19
    move v8, v7

    .line 20
    move v2, v0

    .line 21
    :goto_0
    if-eqz v2, :cond_5

    .line 22
    .line 23
    invoke-interface {p1, p0}, Lq40;->e(Lak2;)I

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    const/4 v9, -0x1

    .line 28
    if-eq v3, v9, :cond_4

    .line 29
    .line 30
    if-eqz v3, :cond_3

    .line 31
    .line 32
    if-eq v3, v0, :cond_2

    .line 33
    .line 34
    const/4 v9, 0x2

    .line 35
    if-eq v3, v9, :cond_1

    .line 36
    .line 37
    const/4 v8, 0x3

    .line 38
    if-ne v3, v8, :cond_0

    .line 39
    .line 40
    invoke-interface {p1, p0, v8}, Lq40;->d(Lak2;I)F

    .line 41
    .line 42
    .line 43
    move-result v8

    .line 44
    or-int/lit8 v4, v4, 0x8

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_0
    new-instance p0, Lni1;

    .line 48
    .line 49
    invoke-direct {p0, v3}, Lni1;-><init>(I)V

    .line 50
    .line 51
    .line 52
    throw p0

    .line 53
    :cond_1
    invoke-interface {p1, p0, v9}, Lq40;->d(Lak2;I)F

    .line 54
    .line 55
    .line 56
    move-result v7

    .line 57
    or-int/lit8 v4, v4, 0x4

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_2
    invoke-interface {p1, p0, v0}, Lq40;->d(Lak2;I)F

    .line 61
    .line 62
    .line 63
    move-result v6

    .line 64
    or-int/lit8 v4, v4, 0x2

    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_3
    invoke-interface {p1, p0, v1}, Lq40;->d(Lak2;I)F

    .line 68
    .line 69
    .line 70
    move-result v5

    .line 71
    or-int/lit8 v4, v4, 0x1

    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_4
    move v2, v1

    .line 75
    goto :goto_0

    .line 76
    :cond_5
    invoke-interface {p1, p0}, Lq40;->l(Lak2;)V

    .line 77
    .line 78
    .line 79
    new-instance v3, Lio/ratex/RaTeXColor;

    .line 80
    .line 81
    const/4 v9, 0x0

    .line 82
    invoke-direct/range {v3 .. v9}, Lio/ratex/RaTeXColor;-><init>(IFFFFLek2;)V

    .line 83
    .line 84
    .line 85
    return-object v3
.end method

.method public bridge synthetic deserialize(Leb0;)Ljava/lang/Object;
    .locals 0

    .line 86
    invoke-virtual {p0, p1}, Lio/ratex/RaTeXColor$$serializer;->deserialize(Leb0;)Lio/ratex/RaTeXColor;

    move-result-object p0

    return-object p0
.end method

.method public getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, Lio/ratex/RaTeXColor$$serializer;->descriptor:Lf32;

    .line 2
    .line 3
    return-object p0
.end method

.method public serialize(Lil0;Lio/ratex/RaTeXColor;)V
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
    invoke-virtual {p0}, Lio/ratex/RaTeXColor$$serializer;->getDescriptor()Lak2;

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
    invoke-static {p2, p1, p0}, Lio/ratex/RaTeXColor;->write$Self$ratex_android_release(Lio/ratex/RaTeXColor;Lr40;Lak2;)V

    .line 16
    .line 17
    .line 18
    throw p1
.end method

.method public bridge synthetic serialize(Lil0;Ljava/lang/Object;)V
    .locals 0

    .line 19
    check-cast p2, Lio/ratex/RaTeXColor;

    invoke-virtual {p0, p1, p2}, Lio/ratex/RaTeXColor$$serializer;->serialize(Lil0;Lio/ratex/RaTeXColor;)V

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
