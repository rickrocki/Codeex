.class public final Lzt1;
.super La80;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public synthetic constructor <init>(I)V
    .locals 0

    .line 15
    sget-object p1, Lz70;->b:Lz70;

    invoke-direct {p0, p1}, Lzt1;-><init>(La80;)V

    return-void
.end method

.method public constructor <init>(La80;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, La80;-><init>()V

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, La80;->a:Ljava/util/LinkedHashMap;

    .line 8
    .line 9
    iget-object p1, p1, La80;->a:Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    invoke-interface {p0, p1}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method
