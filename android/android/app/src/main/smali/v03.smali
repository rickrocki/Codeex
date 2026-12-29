.class public final Lv03;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrj1;


# static fields
.field public static final a:Lv03;

.field public static final b:Lue1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lv03;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lv03;->a:Lv03;

    .line 7
    .line 8
    const-string v0, "kotlin.UInt"

    .line 9
    .line 10
    sget-object v1, Lpf1;->a:Lpf1;

    .line 11
    .line 12
    invoke-static {v1, v0}, Lc03;->a(Lrj1;Ljava/lang/String;)Lue1;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    sput-object v0, Lv03;->b:Lue1;

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final deserialize(Leb0;)Ljava/lang/Object;
    .locals 0

    .line 1
    sget-object p0, Lv03;->b:Lue1;

    .line 2
    .line 3
    invoke-interface {p1, p0}, Leb0;->n(Lak2;)Leb0;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Leb0;->j()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    new-instance p1, Lr03;

    .line 12
    .line 13
    invoke-direct {p1, p0}, Lr03;-><init>(I)V

    .line 14
    .line 15
    .line 16
    return-object p1
.end method

.method public final getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, Lv03;->b:Lue1;

    .line 2
    .line 3
    return-object p0
.end method
