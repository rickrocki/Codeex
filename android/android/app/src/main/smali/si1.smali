.class public final Lsi1;
.super Lzi1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lsi1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lsi1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lsi1;->INSTANCE:Lsi1;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final serializer()Lrj1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lrj1;"
        }
    .end annotation

    .line 1
    sget-object p0, Lti1;->a:Lti1;

    .line 2
    .line 3
    return-object p0
.end method
