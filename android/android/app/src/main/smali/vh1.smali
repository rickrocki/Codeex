.class public final Lvh1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrj1;


# static fields
.field public static final a:Lvh1;

.field public static final b:Luh1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lvh1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lvh1;->a:Lvh1;

    .line 7
    .line 8
    sget-object v0, Luh1;->b:Luh1;

    .line 9
    .line 10
    sput-object v0, Lvh1;->b:Luh1;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final deserialize(Leb0;)Ljava/lang/Object;
    .locals 2

    .line 1
    invoke-static {p1}, Lai3;->a(Leb0;)Lci1;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lth1;

    .line 5
    .line 6
    sget-object v0, Lki1;->a:Lki1;

    .line 7
    .line 8
    new-instance v1, Lsa;

    .line 9
    .line 10
    invoke-direct {v1, v0}, Lsa;-><init>(Lrj1;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v1, p1}, Lk;->c(Leb0;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    check-cast p1, Ljava/util/List;

    .line 18
    .line 19
    invoke-direct {p0, p1}, Lth1;-><init>(Ljava/util/List;)V

    .line 20
    .line 21
    .line 22
    return-object p0
.end method

.method public final getDescriptor()Lak2;
    .locals 0

    .line 1
    sget-object p0, Lvh1;->b:Luh1;

    .line 2
    .line 3
    return-object p0
.end method
